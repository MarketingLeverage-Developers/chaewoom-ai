import SectionHead from '../components/sectionHead';

const Section4 = () => {
    return (
        <section className="section analysis" id="analysis">
            <div className="container">
                <SectionHead
                    title={
                        <>
                            채움과 함께하면
                            <br className="m-br" /> <span className="grad-text">이런 점이 달라요</span>
                        </>
                    }
                    desc={
                        <>
                            서류 준비부터 매달 변제까지 한 번에 관리해 드리니,
                            <br className="m-br" /> 하나하나 신경 쓰지 않으셔도 돼요
                        </>
                    }
                />
                <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
                    <defs>
                        <symbol id="doc" viewBox="0 0 30 38">
                            <path
                                d="M5 1h14l10 10v22a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4V5a4 4 0 0 1 4-4z"
                                fill="#fff"
                                stroke="#b9cdf5"
                                strokeWidth="1.5"
                            />
                            <path
                                d="M19 1v6a4 4 0 0 0 4 4h6"
                                fill="#eaf0fc"
                                stroke="#b9cdf5"
                                strokeWidth="1.5"
                                strokeLinejoin="round"
                            />
                            <rect x="7" y="17" width="16" height="2.4" rx="1.2" fill="#b9cdf5" />
                            <rect x="7" y="22.5" width="13" height="2.4" rx="1.2" fill="#b9cdf5" />
                            <rect x="7" y="28" width="9" height="2.4" rx="1.2" fill="#b9cdf5" />
                        </symbol>
                    </defs>
                </svg>
                <div className="dash reveal">
                    <div className="dash-head">
                        <span className="case-avatar" aria-hidden="true">
                            A
                        </span>
                        <span className="dash-who">
                            <b>34세 직장인 A씨의 변제 현황</b>
                            <small>
                                채무 1억 원 · 변제 1년 차
                            </small>
                        </span>
                        <span className="dash-status">변제 진행 중</span>
                    </div>
                    <div className="fan" data-fan>
                        <div className="acard" data-chart="bars">
                            <small>월 상환액</small>
                            <b>
                                매달 217만 원
                                <br />
                                줄었어요
                            </b>
                            <div className="mini-bars">
                                <i data-h="100%" style={{ height: '100%', background: 'var(--gray-300)' }}></i>
                                <i data-h="12%" style={{ height: '12%', background: 'var(--primary)' }}></i>
                            </div>
                            <div className="mini-legend cols">
                                <span>
                                    회생 전
                                    <br />
                                    245만
                                </span>
                                <span>
                                    회생 후
                                    <br />
                                    28만
                                </span>
                            </div>
                        </div>
                        <div className="acard" data-chart="donut">
                            <small>원금</small>
                            <b>약 90% 감면</b>
                            <div
                                className="donut"
                                data-p="90"
                                style={{ '--p': 90 } as React.CSSProperties}
                                aria-hidden="true"
                            ></div>
                            <div className="mini-legend" style={{ justifyContent: 'center' }}>
                                1억 → 1,008만 원
                            </div>
                        </div>
                        <div className="acard" data-chart="ring">
                            <small>변제 기간</small>
                            <b>36회 중 12회 납부</b>
                            <div className="ring" data-p="33" aria-hidden="true">
                                <span data-count="12" data-suffix="/36">
                                    12/36
                                </span>
                            </div>
                        </div>
                        <div className="acard" data-chart="steps">
                            <small>진행 단계</small>
                            <b>인가 받고 변제 중</b>
                            {/* 지난 단계(.on)는 체크, 지금 단계(.now)는 강조 */}
                            <ol className="a-steps">
                                <li className="on">신청</li>
                                <li className="on">개시</li>
                                <li className="on">인가</li>
                                <li className="now">변제</li>
                            </ol>
                        </div>
                        <div className="acard">
                            <small>신청 자격</small>
                            <b>
                                꾸준한 월급이
                                <br />
                                있어요
                            </b>
                            <span className="a-chip">✓ 급여소득자</span>
                        </div>
                        <div className="acard">
                            <small>독촉 전화</small>
                            <b>
                                개시 결정 후<br />
                                추심이 멈췄어요
                            </b>
                            <span className="a-chip">중지됨</span>
                        </div>
                        <div className="acard" data-chart="docs">
                            <small>제출 서류</small>
                            <b>5개 모두 제출 완료</b>
                            <ul className="a-docs">
                                {['등본', '초본', '소득', '부채', '재산'].map((d) => (
                                    <li className="on" key={d}>
                                        <span className="a-doc">
                                            <svg viewBox="0 0 30 38" aria-hidden="true">
                                                <use href="#doc" />
                                            </svg>
                                        </span>
                                        {d}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="acard">
                            <small>진단·상담 비용</small>
                            <b>
                                첫 진단과 상담은
                                <br />
                                무료였어요
                            </b>
                            <span
                                className="a-chip"
                                style={{ background: 'var(--card-blue)', color: 'var(--primary-press)' }}
                            >
                                0원
                            </span>
                        </div>
                    </div>
                </div>
                <p className="note-small">
                    감면율·금액·기간은 소득과 채무에 따라 사건마다 다릅니다.
                </p>
            </div>
        </section>
    );
};

export default Section4;
