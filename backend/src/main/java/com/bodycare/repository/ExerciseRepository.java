package com.bodycare.repository;

import com.bodycare.domain.BodyPart;
import com.bodycare.domain.Category;
import com.bodycare.domain.Exercise;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ExerciseRepository extends JpaRepository<Exercise, Long> {

    List<Exercise> findByBodyPartOrderByExerciseLevelAscIdAsc(BodyPart bodyPart);

    List<Exercise> findByBodyPartAndCategoryOrderByExerciseLevelAscIdAsc(BodyPart bodyPart, Category category);

    long countByBodyPart(BodyPart bodyPart);
}
