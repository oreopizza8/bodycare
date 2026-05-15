-- ============================================================
-- My Body Click 시드 데이터 (확장본)
-- 활성 부위: 어깨(6) / 코어(6) / 가슴(5) / 팔(6) / 다리(5) = 총 28종
--
-- coaching_tip        : BOSS 가 평소 중요시하는 디테일 코칭 큐 (직접 작성)
-- animation_key       : 폴백용 SVG 컴포넌트 키 (referenceImageUrl 가 있으면 사진이 우선 재생)
-- reference_image_url : free-exercise-db (Unlicense / 퍼블릭 도메인) 시작 자세 사진.
--                       프론트에서 같은 폴더의 1.jpg 와 교차 페이드해 한 rep 을 재현.
-- 데이터 소싱 근거: docs/data-sourcing-research.md
-- ============================================================

-- ===================== 어깨 (SHOULDER) =====================
INSERT INTO exercise (body_part, category, exercise_level, name, description, coaching_tip, animation_type, animation_key, animation_url, reference_image_url, playback_speed, equipment) VALUES
('SHOULDER', 'BODYWEIGHT_BAND', 'STRENGTH', '밴드 사이드 레터럴 레이즈',
 '밴드 가운데를 양발로 밟고 손잡이를 잡은 뒤, 팔꿈치를 살짝 굽힌 상태로 양옆으로 어깨 높이까지 들어 올립니다.',
 '어깨를 으쓱하지 말고 ''아래로 누른'' 상태를 유지하세요. 새끼손가락이 엄지보다 살짝 높게.',
 'SVG_MOTION', 'band-lateral-raise', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Lateral_Raise_-_With_Bands/0.jpg',
 1.0, '저항 밴드'),

('SHOULDER', 'BODYWEIGHT_BAND', 'STRETCHING', '오버헤드 어깨 스트레칭',
 '한 팔을 머리 위로 올리고 반대 손으로 팔꿈치를 잡아 천천히 머리 뒤로 끌어당깁니다.',
 '어깨를 으쓱하지 말고 ''내려서'' 고정. 통증 직전의 ''시원한 당김''에서 호흡과 함께 멈추세요.',
 'SVG_MOTION', 'wall-push-stretch', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Shoulder_Stretch/0.jpg',
 0.5, '맨손'),

('SHOULDER', 'BODYWEIGHT_BAND', 'STRENGTH', '밴드 페이스 풀',
 '밴드를 얼굴 높이에 고정하고 양손으로 잡아 얼굴 쪽으로 당기며 팔꿈치를 뒤로, 견갑골을 모읍니다.',
 '당길 때 ''엄지를 귀 뒤로'' 보낸다는 느낌으로. 라운드 숄더 교정에 특히 좋습니다.',
 'SVG_MOTION', 'band-face-pull', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Band_Pull_Apart/0.jpg',
 1.0, '저항 밴드'),

('SHOULDER', 'EQUIPMENT', 'STRENGTH', '머신 숄더 프레스',
 '시트에 등을 붙이고 손잡이를 어깨 높이에서 잡아, 머리 위로 곧게 밀어 올렸다가 천천히 내립니다.',
 '허리가 시트에서 뜨지 않게 코어에 힘. 팔꿈치를 완전히 잠그지 말고 살짝 여유를 두세요.',
 'SVG_MOTION', 'shoulder-press', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Standing_Dumbbell_Press/0.jpg',
 1.0, '숄더 프레스 머신'),

('SHOULDER', 'EQUIPMENT', 'STRENGTH', '덤벨 프론트 레이즈',
 '덤벨을 허벅지 앞에 두고, 팔꿈치를 거의 편 상태로 어깨 높이까지 앞으로 들어 올립니다.',
 '반동 금지. 내릴 때 2초에 걸쳐 ''버티며'' 내리는 게 핵심입니다.',
 'SVG_MOTION', 'dumbbell-front-raise', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Front_Dumbbell_Raise/0.jpg',
 1.0, '덤벨'),

('SHOULDER', 'BODYWEIGHT_BAND', 'STRETCHING', '머리 뒤 가슴·어깨 스트레칭',
 '양손을 머리 뒤로 깍지 끼고 팔꿈치를 활짝 펴 가슴과 앞 어깨를 부드럽게 늘립니다.',
 '갈비뼈를 들지 말고 코어 잡기. 호흡으로 가슴을 부풀려 더 늘려 보세요.',
 'SVG_MOTION', 'doorway-stretch', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Behind_Head_Chest_Stretch/0.jpg',
 0.5, '맨손'),

-- ===================== 코어 (CORE) =====================
('CORE', 'BODYWEIGHT_BAND', 'STRETCHING', '펠빅 틸트 (Pelvic Tilt)',
 '바닥에 누워 무릎을 세우고, 허리와 바닥 사이 틈이 사라지도록 골반을 천천히 말아 올렸다 풉니다.',
 '항문에 힘을 주고 엉덩이를 살짝 말아 올리세요. 허리로 바닥을 ''눌러 지운다''는 느낌.',
 'SVG_MOTION', 'pelvic-tilt', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bent-Knee_Hip_Raise/0.jpg',
 0.5, '맨손'),

('CORE', 'BODYWEIGHT_BAND', 'STRENGTH', '플랭크',
 '팔꿈치와 발끝으로 몸을 지지하고, 머리부터 발뒤꿈치까지 일직선을 유지합니다.',
 '엉덩이가 솟거나 처지지 않게. 항문과 배꼽을 ''안으로 조인'' 상태로 호흡은 계속.',
 'SVG_MOTION', 'plank', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Plank/0.jpg',
 1.0, '맨손'),

('CORE', 'BODYWEIGHT_BAND', 'STRENGTH', '밴드 러시안 트위스트',
 '앉아서 무릎을 세우고 밴드를 옆에 고정한 뒤, 양손으로 잡아 좌우로 몸통을 회전시킵니다.',
 '팔이 아니라 ''갈비뼈를 돌린다''는 느낌. 회전 끝에서 1초 멈추고 조이세요.',
 'SVG_MOTION', 'band-russian-twist', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Russian_Twist/0.jpg',
 1.0, '저항 밴드'),

('CORE', 'BODYWEIGHT_BAND', 'STRENGTH', '데드버그',
 '누워서 양팔을 천장으로, 무릎을 90도로 든 뒤 반대쪽 팔과 다리를 동시에 천천히 뻗었다 돌아옵니다.',
 '허리가 바닥에서 뜨는 순간이 한계입니다. 그 직전까지만. 골반을 말아 고정하세요.',
 'SVG_MOTION', 'dead-bug', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dead_Bug/0.jpg',
 0.5, '맨손'),

('CORE', 'EQUIPMENT', 'STRENGTH', '케이블 크런치',
 '케이블 앞에 무릎 꿇고 로프를 머리 옆에 잡은 뒤, 복근을 말아 상체를 아래로 둥글게 굽힙니다.',
 '엉덩이를 뒤로 빼지 말고 고정. ''척추를 한 마디씩 만다''는 느낌으로 복근만 사용.',
 'SVG_MOTION', 'cable-crunch', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Crunch/0.jpg',
 1.0, '케이블 머신'),

('CORE', 'EQUIPMENT', 'STRENGTH', '캡틴 체어 레그 레이즈',
 '캡틴 체어에 팔뚝을 대고 매달려, 무릎을 모아 가슴 쪽으로 천천히 들어 올렸다 내립니다.',
 '반동으로 차지 말고 ''골반을 말아'' 올리세요. 내릴 때 다리가 흔들리지 않게 통제.',
 'SVG_MOTION', 'captains-chair', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Reverse_Crunch/0.jpg',
 1.0, '캡틴 체어'),

-- ===================== 가슴 (CHEST) =====================
('CHEST', 'BODYWEIGHT_BAND', 'STRENGTH', '푸시업',
 '어깨너비보다 약간 넓게 손을 짚고, 몸을 일직선으로 유지한 채 가슴이 바닥에 닿을 듯 내렸다 밀어 올립니다.',
 '팔꿈치를 옆으로 90도가 아니라 45도. 견갑골을 모았다 밀어내며 가슴으로 미세요.',
 'SVG_MOTION', 'pushups', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Pushups/0.jpg',
 1.0, '맨손'),

('CHEST', 'EQUIPMENT', 'STRENGTH', '바벨 벤치 프레스',
 '벤치에 누워 어깨너비보다 약간 넓게 바벨을 잡고, 가슴 중앙으로 내렸다가 팔이 펴질 때까지 밀어 올립니다.',
 '어깨를 시트에 박아 두고, 가슴 위쪽이 아니라 ''명치 바로 위''로 내리세요.',
 'SVG_MOTION', 'barbell-bench-press', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Bench_Press_-_Medium_Grip/0.jpg',
 1.0, '바벨, 벤치'),

('CHEST', 'EQUIPMENT', 'STRENGTH', '덤벨 벤치 프레스',
 '양손에 덤벨을 들고 벤치에 누워, 가슴 옆에서 팔을 곧게 펴 덤벨을 위로 밀어 올립니다.',
 '맨 위에서 덤벨이 약간 모이도록. 팔꿈치를 잠그지 말고 가슴 수축에 집중.',
 'SVG_MOTION', 'dumbbell-bench-press', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dumbbell_Bench_Press/0.jpg',
 1.0, '덤벨, 벤치'),

('CHEST', 'EQUIPMENT', 'STRENGTH', '케이블 크로스오버',
 '케이블을 양손으로 잡고 한 발을 앞으로 내딛은 뒤, 호를 그리며 가슴 앞에서 양손을 모읍니다.',
 '팔이 아니라 ''가슴이 모인다''는 느낌으로. 끝에서 1초 짜내듯 멈추세요.',
 'SVG_MOTION', 'cable-crossover', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Cable_Crossover/0.jpg',
 1.0, '케이블 머신'),

('CHEST', 'BODYWEIGHT_BAND', 'STRETCHING', '스태빌리티 볼 가슴 스트레칭',
 '스태빌리티 볼 위에 등을 대고 누워 양팔을 옆으로 늘어뜨려 가슴을 활짝 엽니다.',
 '코어를 잡아 허리가 꺾이지 않게. 깊은 호흡으로 가슴을 천천히 부풀리세요.',
 'SVG_MOTION', 'chest-stretch', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Chest_Stretch_on_Stability_Ball/0.jpg',
 0.5, '스태빌리티 볼'),

-- ===================== 팔 (ARM) =====================
('ARM', 'EQUIPMENT', 'STRENGTH', '바벨 컬',
 '어깨너비로 바벨을 언더그립으로 잡고, 팔꿈치를 옆구리에 고정한 채 가슴 쪽으로 컬합니다.',
 '반동 금지. 팔꿈치가 앞으로 나가지 않게 옆구리에 ''핀으로 꽂은'' 상태 유지.',
 'SVG_MOTION', 'barbell-curl', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Curl/0.jpg',
 1.0, '바벨'),

('ARM', 'EQUIPMENT', 'STRENGTH', '덤벨 얼터네이트 컬',
 '양손에 덤벨을 들고 좌우 번갈아 손목을 돌리며 어깨 쪽으로 컬합니다.',
 '올릴 때 새끼손가락을 위로(슈피네이션). 내릴 때 2초에 걸쳐 통제하며.',
 'SVG_MOTION', 'dumbbell-alt-curl', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dumbbell_Alternate_Bicep_Curl/0.jpg',
 1.0, '덤벨'),

('ARM', 'EQUIPMENT', 'STRENGTH', '해머 컬',
 '덤벨을 망치 잡듯 엄지가 위를 보게 잡고 좌우 번갈아 어깨 쪽으로 컬합니다.',
 '손목을 회전시키지 말 것. 전완(브라키오라디알리스)에 강하게 자극.',
 'SVG_MOTION', 'hammer-curls', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Hammer_Curls/0.jpg',
 1.0, '덤벨'),

('ARM', 'EQUIPMENT', 'STRENGTH', '트라이셉 푸시다운',
 '케이블 바를 잡고 팔꿈치를 옆구리에 고정한 채 아래로 곧게 밀어 내립니다.',
 '팔꿈치 위치 고정 + ''손등으로 바닥을 누른다''는 느낌. 어깨가 앞으로 굽지 않게.',
 'SVG_MOTION', 'triceps-pushdown', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Triceps_Pushdown/0.jpg',
 1.0, '케이블 머신'),

('ARM', 'BODYWEIGHT_BAND', 'STRENGTH', '벤치 딥스',
 '벤치 끝을 잡고 엉덩이를 앞으로 빼, 팔꿈치를 굽혀 몸을 내렸다 다시 밀어 올립니다.',
 '팔꿈치가 옆으로 벌어지지 않게 뒤로. 어깨가 으쓱하지 않게 ''내려서'' 고정.',
 'SVG_MOTION', 'bench-dips', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bench_Dips/0.jpg',
 1.0, '벤치 (맨손)'),

('ARM', 'EQUIPMENT', 'STRENGTH', '트라이셉 덤벨 킥백',
 '한 손과 무릎을 벤치에 대고 다른 손으로 덤벨을 잡아, 팔꿈치를 고정한 채 뒤로 펴 올립니다.',
 '끝에서 1초 짜내고 통제하며 내리세요. 어깨가 흔들리면 무게가 무거운 것.',
 'SVG_MOTION', 'tricep-kickback', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Tricep_Dumbbell_Kickback/0.jpg',
 1.0, '덤벨, 벤치'),

-- ===================== 다리 (LEG) =====================
('LEG', 'BODYWEIGHT_BAND', 'STRENGTH', '맨몸 스쿼트',
 '발을 어깨너비로 벌리고 무릎과 발끝이 같은 방향을 보게, 엉덩이를 뒤로 빼며 허벅지가 바닥과 평행이 될 때까지 앉습니다.',
 '무릎이 안쪽으로 모이지 않게. 발바닥 전체로 바닥을 ''짜낸다''는 느낌.',
 'SVG_MOTION', 'bodyweight-squat', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bodyweight_Squat/0.jpg',
 1.0, '맨손'),

('LEG', 'EQUIPMENT', 'STRENGTH', '바벨 스쿼트',
 '바벨을 승모근 위에 얹고, 발을 어깨너비로 벌려 엉덩이를 뒤로 빼며 평행 깊이까지 앉았다 일어섭니다.',
 '시선은 정면 살짝 아래. 가슴 들고 코어 잡고, 무릎과 발끝 방향 일치.',
 'SVG_MOTION', 'barbell-squat', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Squat/0.jpg',
 1.0, '바벨, 랙'),

('LEG', 'EQUIPMENT', 'STRENGTH', '덤벨 런지',
 '양손에 덤벨을 들고 한 발을 크게 앞으로 내딛어 뒷무릎이 바닥에 닿을 듯 내려갔다가 일어섭니다.',
 '앞 무릎이 발끝을 넘지 않게. 상체를 살짝 앞으로 기울여도 코어는 잡으세요.',
 'SVG_MOTION', 'dumbbell-lunges', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dumbbell_Lunges/0.jpg',
 1.0, '덤벨'),

('LEG', 'EQUIPMENT', 'STRENGTH', '레그 프레스',
 '시트에 등을 붙이고 발판에 어깨너비로 발을 올린 뒤, 무릎이 가슴 쪽으로 오도록 굽혔다가 밀어냅니다.',
 '무릎을 완전히 잠그지 말 것. 허리가 시트에서 뜨면 너무 깊이 내린 것.',
 'SVG_MOTION', 'leg-press', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Leg_Press/0.jpg',
 1.0, '레그 프레스 머신'),

('LEG', 'EQUIPMENT', 'STRENGTH', '스탠딩 카프 레이즈',
 '발 앞부분으로 단차 위에 서서 발뒤꿈치를 천천히 내렸다 최대한 들어 올립니다.',
 '발끝이 안/밖으로 돌아가지 않게 정면. 맨 위에서 1초 짜내세요.',
 'SVG_MOTION', 'standing-calf-raises', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Standing_Calf_Raises/0.jpg',
 1.0, '카프 머신 또는 단차');

-- ===================== 등 (BACK) =====================
INSERT INTO exercise (body_part, category, exercise_level, name, description, coaching_tip, animation_type, animation_key, animation_url, reference_image_url, playback_speed, equipment) VALUES
('BACK', 'BODYWEIGHT_BAND', 'STRENGTH', '풀업',
 '어깨너비보다 약간 넓게 바를 잡고, 가슴을 위로 끌어올린다는 느낌으로 턱이 바 위로 올라올 때까지 당깁니다.',
 '팔로 끌지 말고 ''광배로 팔꿈치를 옆구리에 모은다''. 견갑골을 먼저 내려서 잠그세요.',
 'SVG_MOTION', 'pullups', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Pullups/0.jpg',
 1.0, '풀업 바'),

('BACK', 'EQUIPMENT', 'STRENGTH', '와이드 그립 랫풀다운',
 '머신 시트에 앉아 어깨너비보다 넓게 바를 잡고, 가슴 윗부분으로 바를 당겨 내립니다.',
 '팔꿈치를 ''몸 옆으로 짜낸다''. 어깨가 으쓱 안 되게 견갑부터 아래로 누르세요.',
 'SVG_MOTION', 'lat-pulldown', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Wide-Grip_Lat_Pulldown/0.jpg',
 1.0, '랫풀다운 머신'),

('BACK', 'EQUIPMENT', 'STRENGTH', '시티드 케이블 로우',
 '시트에 앉아 발판을 밟고, 케이블 손잡이를 배꼽 쪽으로 당겨 견갑골을 모읍니다.',
 '상체를 흔들지 말고 고정. ''양 견갑 사이로 연필을 끼우는'' 느낌으로 모으세요.',
 'SVG_MOTION', 'seated-cable-row', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Seated_Cable_Rows/0.jpg',
 1.0, '케이블 로우 머신'),

('BACK', 'EQUIPMENT', 'STRENGTH', '원암 덤벨 로우',
 '한 무릎과 손을 벤치에 대고, 다른 손으로 덤벨을 잡아 골반 쪽으로 당겨 올렸다 내립니다.',
 '팔꿈치가 천장을 향하게. 회전(트위스트)으로 들지 말고 등으로만 끌어 올리세요.',
 'SVG_MOTION', 'one-arm-row', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/One-Arm_Dumbbell_Row/0.jpg',
 1.0, '덤벨, 벤치'),

('BACK', 'EQUIPMENT', 'STRENGTH', '벤트 오버 바벨 로우',
 '무릎을 살짝 굽히고 상체를 45도 숙인 자세에서, 바벨을 배꼽 아래로 당겨 올립니다.',
 '허리는 곧게 등은 평평. 반동 없이 ''광배에 끼우는'' 동작으로 통제.',
 'SVG_MOTION', 'bent-over-row', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Bent_Over_Barbell_Row/0.jpg',
 1.0, '바벨'),

('BACK', 'BODYWEIGHT_BAND', 'STRENGTH', '슈퍼맨',
 '엎드려 누워 양팔과 양다리를 동시에 천장으로 들어 올려 등 아래쪽을 조였다 풉니다.',
 '목을 꺾지 말고 시선은 바닥. 엉덩이를 함께 조여 허리를 보호하세요.',
 'SVG_MOTION', 'superman', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Superman/0.jpg',
 1.0, '맨손'),

-- ===================== 둔근 (GLUTE) =====================
('GLUTE', 'BODYWEIGHT_BAND', 'STRENGTH', '싱글 레그 글루트 브릿지',
 '누워서 한 무릎을 세우고 다른 다리는 위로 뻗은 채, 엉덩이를 천장으로 밀어 올렸다 내립니다.',
 '허리가 아니라 ''엉덩이로 밀어 올린다''. 맨 위에서 1초 짜내세요.',
 'SVG_MOTION', 'single-leg-glute-bridge', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Single_Leg_Glute_Bridge/0.jpg',
 1.0, '맨손'),

('GLUTE', 'BODYWEIGHT_BAND', 'STRENGTH', '밴드 힙 리프트',
 '골반에 밴드를 두르고 누운 자세에서 엉덩이를 들어 올려 밴드 저항을 이겨내며 위에서 1초 멈췄다 내립니다.',
 '무릎을 안쪽으로 모으지 말고 ''바깥으로 미세요''. 둔근 옆쪽(중둔근)까지 자극.',
 'SVG_MOTION', 'hip-lift-band', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Hip_Lift_with_Band/0.jpg',
 1.0, '저항 밴드'),

('GLUTE', 'EQUIPMENT', 'STRENGTH', '스모 데드리프트',
 '발을 어깨너비보다 넓게 벌리고 발끝은 약간 바깥, 바벨을 양손으로 잡아 엉덩이로 밀며 일어섭니다.',
 '무릎과 발끝 같은 방향. 들어 올리는 동작이 아니라 ''엉덩이로 바벨을 미는'' 느낌.',
 'SVG_MOTION', 'sumo-deadlift', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Sumo_Deadlift/0.jpg',
 1.0, '바벨'),

('GLUTE', 'EQUIPMENT', 'STRENGTH', '글루트 햄 레이즈',
 '글루트 햄 머신에 무릎을 고정하고 상체를 천천히 내렸다가 햄스트링과 둔근으로 끌어 올립니다.',
 '처음엔 ''쓰러지지 않게 통제''만 해도 충분. 가동 범위를 점진적으로 늘리세요.',
 'SVG_MOTION', 'glute-ham-raise', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Glute_Ham_Raise/0.jpg',
 0.5, '글루트 햄 머신'),

('GLUTE', 'BODYWEIGHT_BAND', 'STRENGTH', '사이드 레그 레이즈',
 '옆으로 누워 다리를 곧게 편 채, 위쪽 다리를 천천히 들어 올렸다 내립니다.',
 '발끝을 살짝 아래로 기울여(엄지가 아래) 들어야 둔근 옆쪽(중둔근)에 정확히 자극.',
 'SVG_MOTION', 'side-leg-raises', NULL,
 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Side_Leg_Raises/0.jpg',
 1.0, '맨손');
