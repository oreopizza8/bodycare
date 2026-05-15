package com.bodycare.domain;

/**
 * 운동 강도 구분 태그 (스트레칭 / 근력 운동).
 */
public enum ExerciseLevel {
    STRETCHING("스트레칭"),
    STRENGTH("근력 운동");

    private final String labelKo;

    ExerciseLevel(String labelKo) {
        this.labelKo = labelKo;
    }

    public String getLabelKo() {
        return labelKo;
    }
}
