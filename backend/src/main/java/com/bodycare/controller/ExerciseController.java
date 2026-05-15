package com.bodycare.controller;

import com.bodycare.domain.BodyPart;
import com.bodycare.domain.Category;
import com.bodycare.dto.BodyPartSummary;
import com.bodycare.dto.ExerciseResponse;
import com.bodycare.service.ExerciseService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * 운동 정보 조회 API.
 * 개인 로컬 사용 목적이므로 조회(GET) 엔드포인트만 노출한다.
 */
@RestController
@RequestMapping("/api")
public class ExerciseController {

    private final ExerciseService exerciseService;

    public ExerciseController(ExerciseService exerciseService) {
        this.exerciseService = exerciseService;
    }

    /** 전체 운동 + 부위별 필터. 프론트 오프라인 스냅샷 생성에도 이 응답을 사용. */
    @GetMapping("/exercises")
    public List<ExerciseResponse> getExercises(
            @RequestParam(required = false) BodyPart bodyPart,
            @RequestParam(required = false) Category category) {
        if (bodyPart == null) {
            return exerciseService.findAll();
        }
        return exerciseService.findByBodyPart(bodyPart, category);
    }

    @GetMapping("/exercises/{id}")
    public ExerciseResponse getExercise(@PathVariable Long id) {
        return exerciseService.findById(id);
    }

    /** 보디 맵에 표시할 부위 목록 + 부위별 운동 수 */
    @GetMapping("/body-parts")
    public List<BodyPartSummary> getBodyParts() {
        return exerciseService.bodyPartSummaries();
    }

    /** 헬스 체크 */
    @GetMapping("/health")
    public String health() {
        return "OK";
    }
}
