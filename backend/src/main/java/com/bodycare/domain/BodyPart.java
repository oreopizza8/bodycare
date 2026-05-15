package com.bodycare.domain;

/**
 * 인체 부위 식별자. 우선순위: SHOULDER, CORE (핸드오프 요구사항 2 - 우선 순위 부위).
 * 나머지 부위는 데이터 확장을 위한 자리만 마련해 둔다.
 */
public enum BodyPart {
    SHOULDER("어깨"),
    CORE("코어"),
    CHEST("가슴"),
    BACK("등"),
    ARM("팔"),
    LEG("다리"),
    GLUTE("엉덩이"),
    NECK("목");

    private final String labelKo;

    BodyPart(String labelKo) {
        this.labelKo = labelKo;
    }

    public String getLabelKo() {
        return labelKo;
    }
}
