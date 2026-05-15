package com.bodycare.dto;

import com.bodycare.domain.Exercise;

/**
 * 프론트엔드로 내려보내는 운동 응답 DTO.
 * enum 은 name() 문자열로, label 은 한글로 함께 제공해 프론트가 바로 표시할 수 있게 한다.
 */
public record ExerciseResponse(
        Long id,
        String bodyPart,
        String bodyPartLabel,
        String category,
        String categoryLabel,
        String exerciseLevel,
        String exerciseLevelLabel,
        String name,
        String description,
        String coachingTip,
        String animationType,
        String animationKey,
        String animationUrl,
        String referenceImageUrl,
        Double playbackSpeed,
        String equipment
) {
    public static ExerciseResponse from(Exercise e) {
        return new ExerciseResponse(
                e.getId(),
                e.getBodyPart().name(),
                e.getBodyPart().getLabelKo(),
                e.getCategory().name(),
                e.getCategory().getLabelKo(),
                e.getExerciseLevel().name(),
                e.getExerciseLevel().getLabelKo(),
                e.getName(),
                e.getDescription(),
                e.getCoachingTip(),
                e.getAnimationType() == null ? null : e.getAnimationType().name(),
                e.getAnimationKey(),
                e.getAnimationUrl(),
                e.getReferenceImageUrl(),
                e.getPlaybackSpeed(),
                e.getEquipment()
        );
    }
}
