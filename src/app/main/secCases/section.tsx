import SectionHead from '../components/sectionHead';
import { CASES, CASE_ICON } from '../data';

// 2. 성공 사례: 카드 6장 (자세히 보기 → 상세 창 #case-1~6, components/sheet.tsx) + 결과 숫자 띠
const SectionCases = () => {
    return (
        <section className="section cases" id="cases">
            <div className="container">
                <SectionHead
                    num="02"
                    label="성공 사례"
                    title={
                        <>
                            내 채무, 얼마나
                            <br />
                            <span className="grad-text">달라질 수 있을까요?</span>
                        </>
                    }
                    desc={
                        <>
                            실제로 법원 결정을 받은 사례예요.
                            <br />
                            자세히 보기를 누르면 진행 과정과 결정문을 볼 수 있어요.
                        </>
                    }
                />
                <div className="case-grid reveal" data-cases>
                    {CASES.map((c, i) => (
                        <article className="case" key={c.no}>
                            <div className="case-top">
                                <div
                                    className="case-donut"
                                    data-p={c.rate}
                                    style={{ '--p': c.rate } as React.CSSProperties}
                                    role="img"
                                    aria-label={`탕감률 ${c.rate}%`}
                                >
                                    <span aria-hidden="true">
                                        탕감률
                                        <b data-count={c.rate} data-suffix="%">
                                            {c.rate}%
                                        </b>
                                    </span>
                                </div>
                                <div>
                                    <span className="case-tag">
                                        <img src={CASE_ICON[c.cat]} alt="" width={28} height={28} />
                                        {c.cat}
                                    </span>
                                    <p className="case-court">{c.court}</p>
                                </div>
                            </div>
                            <div className="case-rows">
                                <div>
                                    총 채무액<b>{c.total}</b>
                                </div>
                                <div>
                                    월 변제금<b>{c.month}</b>
                                </div>
                                <div>
                                    변제 기간<b>{c.period}</b>
                                </div>
                            </div>
                            <p className="case-cut">{c.cut} 탕감</p>
                            <button className="case-more" type="button" data-case={i}>
                                자세히 보기 <span aria-hidden="true">›</span>
                            </button>
                        </article>
                    ))}
                </div>
                <div className="case-stats reveal" data-case-stats>
                    <div className="cs-item">
                        <svg className="cs-ring" viewBox="0 0 80 80" aria-hidden="true">
                            <circle cx="40" cy="40" r="34" />
                            <circle
                                className="cs-arc"
                                cx="40"
                                cy="40"
                                r="34"
                                pathLength={100}
                                transform="rotate(-90 40 40)"
                                data-p="93"
                                style={{ '--p': 93 } as React.CSSProperties}
                            />
                            <path d="M40 28v22M31 42l9 9 9-9" />
                        </svg>
                        <small>실제 최대 탕감률</small>
                        <b data-count="93" data-suffix="%">
                            93%
                        </b>
                    </div>
                    <div className="cs-item">
                        <svg className="cs-ring" viewBox="0 0 80 80" aria-hidden="true">
                            <circle cx="40" cy="40" r="34" />
                            <circle
                                className="cs-arc"
                                cx="40"
                                cy="40"
                                r="34"
                                pathLength={100}
                                transform="rotate(-90 40 40)"
                                data-p="99"
                                style={{ '--p': 99 } as React.CSSProperties}
                            />
                            <path d="M29 41l8 8 15-16" />
                        </svg>
                        <small>인가율</small>
                        <b data-count="99" data-suffix="%">
                            99%
                        </b>
                    </div>
                    <p className="cs-proof">
                        <img className="cs-medal" src="/assets/clipart/medal.webp" width={240} height={371} alt="" />
                        <span>
                            채움회생에서는
                            <br />
                            <em>결과로 증명</em>합니다
                        </span>
                    </p>
                </div>
                <p className="note-small">
                    사례의 금액·탕감률은 각 사건의 결과이며, 소득·재산·채무에 따라 사건마다 다릅니다.
                </p>
            </div>
        </section>
    );
};

export default SectionCases;
