package com.bodycare.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 * 운동 동작 1건. 핸드오프 문서 "4. 데이터 구조 보완" 을 그대로 반영한 엔티티.
 */
@Entity
@Table(name = "exercise")
public class Exercise {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 부위 식별자 (SHOULDER, CORE ...) */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private BodyPart bodyPart;

    /** BODYWEIGHT_BAND(맨손+밴드) / EQUIPMENT(기구) */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Category category;

    /** 스트레칭 / 근력 운동 구분 태그 */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private ExerciseLevel exerciseLevel;

    /** 운동 이름 (예: 밴드 사이드 레터럴 레이즈) */
    @Column(nullable = false, length = 120)
    private String name;

    /** 동작 설명 / 개인 맞춤 코칭 포인트 */
    @Column(length = 1000)
    private String description;

    /** BOSS 가 평소 중요시하는 디테일 코칭 큐 (예: "항문에 힘을 주고 엉덩이를 말아 올리세요") */
    @Column(length = 500)
    private String coachingTip;

    /** 애니메이션 렌더 방식 */
    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private AnimationType animationType;

    /** 내장 SVG 모션 컴포넌트 키 (animationType = SVG_MOTION 일 때 사용) */
    @Column(length = 60)
    private String animationKey;

    /** 외부 Lottie/GIF 경로 (animationType = LOTTIE/GIF 일 때 사용) */
    @Column(length = 300)
    private String animationUrl;

    /**
     * 실제 자세 참고 사진 URL. 출처: yuhonas/free-exercise-db (Unlicense / 퍼블릭 도메인).
     * 인앱 애니메이션(SVG_MOTION)과 별개로, 실제 사람의 자세를 참고용으로 보여준다.
     * 오프라인(헬스장)에서는 PWA 런타임 캐시로 제공된다.
     */
    @Column(length = 300)
    private String referenceImageUrl;

    /** 애니메이션 기본 재생 속도 (0.5 ~ 1.0) */
    @Column(nullable = false)
    private Double playbackSpeed = 1.0;

    /** 필요 도구 (예: 저항 밴드, 덤벨) */
    @Column(length = 80)
    private String equipment;

    protected Exercise() {
    }

    public Exercise(BodyPart bodyPart, Category category, ExerciseLevel exerciseLevel,
                    String name, String description, String coachingTip,
                    AnimationType animationType, String animationKey, String animationUrl,
                    String referenceImageUrl, Double playbackSpeed, String equipment) {
        this.bodyPart = bodyPart;
        this.category = category;
        this.exerciseLevel = exerciseLevel;
        this.name = name;
        this.description = description;
        this.coachingTip = coachingTip;
        this.animationType = animationType;
        this.animationKey = animationKey;
        this.animationUrl = animationUrl;
        this.referenceImageUrl = referenceImageUrl;
        this.playbackSpeed = playbackSpeed;
        this.equipment = equipment;
    }

    public Long getId() {
        return id;
    }

    public BodyPart getBodyPart() {
        return bodyPart;
    }

    public Category getCategory() {
        return category;
    }

    public ExerciseLevel getExerciseLevel() {
        return exerciseLevel;
    }

    public String getName() {
        return name;
    }

    public String getDescription() {
        return description;
    }

    public String getCoachingTip() {
        return coachingTip;
    }

    public AnimationType getAnimationType() {
        return animationType;
    }

    public String getAnimationKey() {
        return animationKey;
    }

    public String getAnimationUrl() {
        return animationUrl;
    }

    public String getReferenceImageUrl() {
        return referenceImageUrl;
    }

    public Double getPlaybackSpeed() {
        return playbackSpeed;
    }

    public String getEquipment() {
        return equipment;
    }
}
