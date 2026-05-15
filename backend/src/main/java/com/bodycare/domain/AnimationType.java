package com.bodycare.domain;

/**
 * 애니메이션 렌더 방식.
 * SVG_MOTION : 프론트엔드에 내장된 Framer Motion 기반 SVG 컴포넌트 (오프라인 자립, 기본값)
 * LOTTIE     : 외부 Lottie JSON (animationUrl 사용) - 향후 확장용
 * GIF        : 외부 GIF (animationUrl 사용) - 향후 확장용
 */
public enum AnimationType {
    SVG_MOTION,
    LOTTIE,
    GIF
}
