const mapData = {
  buildings: [
    {
      id: 'b1',
      name: '대학본부 (Main Administration)',
      lat: 35.9696,
      lng: 126.9573,
      type: 'building',
      icon: '🏢',
      description: '원광대학교의 행정 업무를 총괄하는 대학본부입니다.',
      prosCons: '장점: 주요 행정 처리가 가능함. 단점: 학생 방문 빈도는 낮음.'
    },
    {
      id: 'b2',
      name: '중앙도서관 (Central Library)',
      lat: 35.9698,
      lng: 126.9565,
      type: 'building',
      icon: '📚',
      description: '방대한 자료를 갖춘 원광대학교 중앙도서관입니다.',
      prosCons: '장점: 방대한 자료와 조용한 열람실. 단점: 시험기간에 자리 잡기 힘들 수 있음.'
    },
    {
      id: 'b3',
      name: '학생회관 (Student Union)',
      lat: 35.9675,
      lng: 126.9572,
      type: 'building',
      icon: '👥',
      description: '다양한 학생 편의시설과 동아리방, 학생식당이 있습니다.',
      prosCons: '장점: 편의점, 식당, 카페가 있음. 단점: 점심시간에 붐빔.'
    },
    {
      id: 'b4',
      name: '숭산기념관 (Sungsan Memorial Hall)',
      lat: 35.9690,
      lng: 126.9560,
      type: 'building',
      icon: '🏛️',
      description: '각종 국제 학술대회와 주요 행사가 열리는 기념관입니다.',
      prosCons: '장점: 시설이 크고 웅장함. 단점: 평소 출입이 제한적임.'
    },
    {
      id: 'b5',
      name: '사범대학 (College of Education)',
      lat: 35.9691,
      lng: 126.9575,
      type: 'building',
      icon: '🧑‍🏫',
      description: '예비 교사들을 양성하는 사범대학 건물입니다.',
      prosCons: '장점: 임용 관련 자료가 많음. 단점: 타 단과대에 비해 건물이 약간 오래됨.'
    },
    {
      id: 'b6',
      name: '인문대학 (College of Humanities)',
      lat: 35.9682,
      lng: 126.9588,
      type: 'building',
      icon: '📖',
      description: '인문학 관련 전공 강의가 주로 열리는 곳입니다.',
      prosCons: '장점: 캠퍼스 중심과 가까움. 단점: 유동 인구가 많아 복잡할 수 있음.'
    },
    {
      id: 'b7',
      name: '창의공과대학 (College of Engineering)',
      lat: 35.9665,
      lng: 126.9585,
      type: 'building',
      icon: '⚙️',
      description: '다양한 공학 전공 및 실습실이 위치한 공과대학입니다.',
      prosCons: '장점: 최신 실습 장비 보유. 단점: 캠퍼스 외곽에 위치해 걷기 멂.'
    },
    {
      id: 'b8',
      name: '의과대학 (College of Medicine)',
      lat: 35.9650,
      lng: 126.9540,
      type: 'building',
      icon: '🩺',
      description: '의학도들이 공부하는 의과대학 건물입니다.',
      prosCons: '장점: 병원과 매우 가까움. 단점: 캠퍼스 주요 상권과 거리가 있음.'
    },
    {
      id: 'b9',
      name: '원광대학교병원 (Wonkwang Univ. Hospital)',
      lat: 35.9640,
      lng: 126.9530,
      type: 'building',
      icon: '🏥',
      description: '지역 최고 수준의 의료 서비스를 제공하는 부속 병원입니다.',
      prosCons: '장점: 응급 시 빠른 대처 가능. 단점: 병원 방문객으로 주차가 어려울 수 있음.'
    },
    {
      id: 'b10',
      name: '한의과대학 (College of Oriental Medicine)',
      lat: 35.9660,
      lng: 126.9550,
      type: 'building',
      icon: '🌿',
      description: '전국 최고 수준의 한의과대학 건물입니다.',
      prosCons: '장점: 전통 깊고 우수한 시설. 단점: 한약재 냄새가 날 수 있음.'
    },
    {
      id: 'b11',
      name: '프라임관 (Prime Hall)',
      lat: 35.9685,
      lng: 126.9590,
      type: 'building',
      icon: '✨',
      description: '가장 최근에 지어진 최신식 강의동입니다.',
      prosCons: '장점: 시설이 매우 깨끗하고 현대적임. 단점: 강의실 찾기가 약간 복잡함.'
    },
    {
      id: 'b12',
      name: '학생생활관 (Dormitory)',
      lat: 35.9720,
      lng: 126.9600,
      type: 'building',
      icon: '🛏️',
      description: '학생들의 편안한 휴식을 책임지는 기숙사 단지입니다.',
      prosCons: '장점: 아침 수업 지각 확률이 낮음. 단점: 통금 시간이 존재함.'
    },
    {
      id: 'b13',
      name: '문화체육관 (Gymnasium)',
      lat: 35.9710,
      lng: 126.9550,
      type: 'building',
      icon: '🏟️',
      description: '각종 체육 행사와 동아리 활동이 진행되는 체육관입니다.',
      prosCons: '장점: 실내 체육 및 샤워 시설 구비. 단점: 행사 시 소음 발생.'
    },
    {
      id: 'b14',
      name: '수덕호 (Sudeokho Lake)',
      lat: 35.9680,
      lng: 126.9555,
      type: 'building',
      icon: '🦆',
      description: '원광대학교 캠퍼스의 아름다운 상징인 수덕호입니다.',
      prosCons: '장점: 산책하기 매우 좋고 경치가 아름다움. 단점: 여름철 모기가 있을 수 있음.'
    }
  ],
  restaurants: [
    {
      id: 'r1',
      name: '원광카츠 (익산원광대본점)',
      lat: 35.9590,
      lng: 126.9560,
      type: 'restaurant',
      icon: '🥩',
      description: '서동생마숙성돈카츠가 유명한 대학로 대표 돈까스 맛집입니다.',
      rating: 4.8
    },
    {
      id: 'r2',
      name: '콩불 (익산대학로점)',
      lat: 35.9590,
      lng: 126.9573,
      type: 'restaurant',
      icon: '🥘',
      description: '가성비 좋고 든든한 콩나물 불고기. 볶음밥은 필수 코스!',
      rating: 4.6
    },
    {
      id: 'r3',
      name: '소룡각',
      lat: 35.9615,
      lng: 126.9565,
      type: 'restaurant',
      icon: '🍜',
      description: '대학로 먹자골목에 위치한 인기 만점 중식당입니다.',
      rating: 4.4
    },
    {
      id: 'r4',
      name: '하나요리당고',
      lat: 35.9636,
      lng: 126.9560,
      type: 'restaurant',
      icon: '🍥',
      description: '깊고 진한 국물이 일품인 일식 라멘 전문점입니다.',
      rating: 4.7
    },
    {
      id: 'r5',
      name: '블루본즈 (베이커리 카페)',
      lat: 35.9606,
      lng: 126.9549,
      type: 'restaurant',
      icon: '🥐',
      description: '맛있는 베이커리와 감성적인 인테리어가 돋보이는 핫플 카페.',
      rating: 4.5
    },
    {
      id: 'r6',
      name: '용용선생 (익산원광대점)',
      lat: 35.9614,
      lng: 126.9566,
      type: 'restaurant',
      icon: '🍻',
      description: '분위기 좋은 술자리와 이색적인 홍콩식 안주를 제공합니다.',
      rating: 4.6
    }
  ],
  obstacles: [
    {
      id: 'o1',
      lat: 35.9685,
      lng: 126.9582,
      radius: 30, // meters
      message: '공사중! (Construction Area)'
    }
  ]
};

// Expose to global scope
window.mapData = mapData;
