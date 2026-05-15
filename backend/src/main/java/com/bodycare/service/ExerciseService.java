package com.bodycare.service;

import com.bodycare.domain.BodyPart;
import com.bodycare.domain.Category;
import com.bodycare.dto.BodyPartSummary;
import com.bodycare.dto.ExerciseResponse;
import com.bodycare.repository.ExerciseRepository;
import java.util.Arrays;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class ExerciseService {

    private final ExerciseRepository exerciseRepository;

    public ExerciseService(ExerciseRepository exerciseRepository) {
        this.exerciseRepository = exerciseRepository;
    }

    /** 전체 운동 (프론트 오프라인 스냅샷 번들용으로도 사용) */
    public List<ExerciseResponse> findAll() {
        return exerciseRepository.findAll().stream()
                .map(ExerciseResponse::from)
                .toList();
    }

    /** 부위별 운동 조회, category 가 주어지면 추가 필터링 */
    public List<ExerciseResponse> findByBodyPart(BodyPart bodyPart, Category category) {
        var exercises = (category == null)
                ? exerciseRepository.findByBodyPartOrderByExerciseLevelAscIdAsc(bodyPart)
                : exerciseRepository.findByBodyPartAndCategoryOrderByExerciseLevelAscIdAsc(bodyPart, category);
        return exercises.stream().map(ExerciseResponse::from).toList();
    }

    public ExerciseResponse findById(Long id) {
        return exerciseRepository.findById(id)
                .map(ExerciseResponse::from)
                .orElseThrow(() -> new IllegalArgumentException("운동을 찾을 수 없습니다: id=" + id));
    }

    /** 보디 맵용 부위 요약 (운동 1건 이상 보유한 부위만) */
    public List<BodyPartSummary> bodyPartSummaries() {
        return Arrays.stream(BodyPart.values())
                .map(bp -> new BodyPartSummary(bp.name(), bp.getLabelKo(),
                        exerciseRepository.countByBodyPart(bp)))
                .filter(s -> s.exerciseCount() > 0)
                .toList();
    }
}
