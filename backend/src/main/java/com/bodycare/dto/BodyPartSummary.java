package com.bodycare.dto;

/**
 * 보디 맵에서 각 부위를 표시할 때 쓰는 요약 정보 (부위 코드 / 한글명 / 보유 운동 수).
 */
public record BodyPartSummary(
        String bodyPart,
        String label,
        long exerciseCount
) {
}
