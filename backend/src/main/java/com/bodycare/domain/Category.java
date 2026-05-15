package com.bodycare.domain;

/**
 * 운동 모드 토글 대상 카테고리.
 * BODYWEIGHT_BAND : 맨손 운동 + 밴드 (요구사항대로 밴드를 맨손 카테고리에 통합)
 * EQUIPMENT       : 헬스 기구
 */
public enum Category {
    BODYWEIGHT_BAND("맨손 + 밴드"),
    EQUIPMENT("헬스 기구");

    private final String labelKo;

    Category(String labelKo) {
        this.labelKo = labelKo;
    }

    public String getLabelKo() {
        return labelKo;
    }
}
