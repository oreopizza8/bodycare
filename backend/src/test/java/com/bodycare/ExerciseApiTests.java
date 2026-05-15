package com.bodycare;

import static org.hamcrest.Matchers.everyItem;
import static org.hamcrest.Matchers.greaterThan;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.not;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

/**
 * 테스터 역할: 시드 데이터 + API 통합 검증.
 * 어깨/코어 우선순위 데이터가 정상 로드되고 필터가 동작하는지 확인한다.
 * (Spring Boot 4 의 autoconfigure 모듈에 의존하지 않도록 MockMvc 를 직접 구성)
 */
@SpringBootTest
class ExerciseApiTests {

    @Autowired
    WebApplicationContext context;

    MockMvc mockMvc;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.webAppContextSetup(context).build();
    }

    @Test
    void 헬스체크_응답() throws Exception {
        mockMvc.perform(get("/api/health"))
                .andExpect(status().isOk())
                .andExpect(content().string("OK"));
    }

    @Test
    void 전체_운동은_39종이_시드된다() throws Exception {
        mockMvc.perform(get("/api/exercises"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(39)));
    }

    @Test
    void 어깨_부위_필터링() throws Exception {
        mockMvc.perform(get("/api/exercises").param("bodyPart", "SHOULDER"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(6)))
                .andExpect(jsonPath("$[*].bodyPart", everyItem(is("SHOULDER"))));
    }

    @Test
    void 코어_맨손밴드_카테고리_필터링() throws Exception {
        mockMvc.perform(get("/api/exercises")
                        .param("bodyPart", "CORE")
                        .param("category", "BODYWEIGHT_BAND"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(4)))
                .andExpect(jsonPath("$[*].category", everyItem(is("BODYWEIGHT_BAND"))));
    }

    @Test
    void enum_쿼리는_소문자도_허용된다() throws Exception {
        mockMvc.perform(get("/api/exercises").param("bodyPart", "shoulder"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(6)));
    }

    @Test
    void 부위_요약은_7개_부위가_노출된다() throws Exception {
        mockMvc.perform(get("/api/body-parts"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(7)))
                .andExpect(jsonPath("$[*].exerciseCount", everyItem(greaterThan(0))));
    }

    @Test
    void 코칭_큐와_애니메이션_키가_모두_채워져_있다() throws Exception {
        mockMvc.perform(get("/api/exercises"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].coachingTip", everyItem(not(is("")))))
                .andExpect(jsonPath("$[*].animationKey", everyItem(not(is("")))))
                .andExpect(jsonPath("$[*].playbackSpeed", everyItem(greaterThan(0.0))));
    }

    @Test
    void 단건_조회() throws Exception {
        mockMvc.perform(get("/api/exercises/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id", is(1)))
                .andExpect(jsonPath("$.bodyPartLabel", is("어깨")));
    }

    @Test
    void 참고_사진_URL이_운동에_바인딩된다() throws Exception {
        // free-exercise-db 에서 소싱한 검증된 참고 사진이 매칭 운동에 바인딩되어야 한다.
        mockMvc.perform(get("/api/exercises/8")) // 플랭크
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.referenceImageUrl",
                        is("https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Plank/0.jpg")));
    }
}
