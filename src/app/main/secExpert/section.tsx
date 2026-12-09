import SectionHead from '../components/sectionHead';

// 4. 전문 변호사: 등록증서 띠 배너(화면 가로 끝까지) + [전국 1% · 비교표]
const SectionExpert = () => {
    return (
        <section className="section expert" id="expert">
            <div className="container">
                <SectionHead
                    title={
                        <>
                            채움회생은
                            <br className="m-br" />{' '}
                            <span className="grad-text">
                                전국 <span className="ex-nw">1%뿐인</span> 전문분야등록
                            </span>
                            ,
                            <br />
                            개인회생 전문 변호사가 함께합니다.
                        </>
                    }
                />
            </div>

            {/* 등록증서 띠 배너: [등록증서 | 말풍선·이름 | 천찬희 대표변호사], 증서와 사진이 띠 위로 솟음 */}
            <div className="ex-band reveal">
                <div className="ex-deco" aria-hidden="true">
                    <i className="d4"></i>
                    <i className="d1"></i>
                    <i className="d2"></i>
                    <i className="d3"></i>
                    <i className="d6"></i>
                    <i className="d5"></i>
                </div>
                <div className="container ex-band-in">
                    <div className="ex-band-cert">
                        <img
                            className="ex-cert"
                            src="/assets/cert/specialist-certificate.png"
                            alt="천찬희 변호사 대한변호사협회 도산 전문분야 등록증서 (등록번호 제2026-463호, 2026. 5. 26.)"
                            width={390}
                            height={539}
                            loading="lazy"
                        />
                        <img
                            className="ex-gavel"
                            src="/assets/clipart/gavel.webp"
                            alt=""
                            width={760}
                            height={516}
                            loading="lazy"
                            aria-hidden="true"
                        />
                    </div>
                    <div className="ex-band-copy">
                        <blockquote className="ex-say">
                            <p>
                                <b>빚 문제, 혼자 버티지 마세요.</b>지금 상황에서 할 수 있는 방법부터 함께 찾고,
                                <br />
                                서류 하나하나 제가 직접 검토하겠습니다.
                            </p>
                        </blockquote>
                        <div className="ex-sign">
                            <p className="ex-band-lead">
                                대한변호사협회 <span className="ex-nw">도산 전문분야 등록 변호사</span>
                            </p>
                            <p className="ex-band-name">
                                <span className="grad-text">천찬희</span> <span className="ex-nw">대표변호사</span>
                            </p>
                        </div>
                    </div>
                    <div className="ex-band-who">
                        <img
                            src="/assets/lawyer/cheon-chanhee.webp"
                            alt="천찬희 대표변호사"
                            width={575}
                            height={815}
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="ex-cmp reveal">
                    <div className="ex-head">
                        <p className="ex-big">
                            <span className="sr-only">약 1%</span>
                            <span aria-hidden="true">
                                1<i>%</i>
                            </span>
                        </p>
                        <p className="ex-head-t">
                            전국 변호사 <b>38,234명</b> 중
                            <br />
                            <em>도산 전문분야 등록은 495명</em>뿐
                        </p>
                    </div>
                    <div className="ex-tcard">
                        <table className="ex-table">
                            <caption className="sr-only">일반 종합로펌·채움회생·도산전문 표방 사무소 비교</caption>
                            <thead>
                                <tr>
                                    <th scope="col">
                                        <span className="sr-only">구분</span>
                                    </th>
                                    <th scope="col">일반 종합로펌</th>
                                    <th scope="col" className="is-y">
                                        채움회생
                                    </th>
                                    <th scope="col">‘도산전문’ 표방</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <th scope="row">자격</th>
                                    <td>광고 대행 중심 상담</td>
                                    <td className="is-y">변협 도산 전문등록</td>
                                    <td>변호사 자기 표방</td>
                                </tr>
                                <tr>
                                    <th scope="row">처리</th>
                                    <td>표준 서류로 일괄 접수</td>
                                    <td className="is-y">
                                        <span className="ex-nw">회생·파산만</span> 전담
                                    </td>
                                    <td>여러 분야 함께 수행</td>
                                </tr>
                                <tr>
                                    <th scope="row">책임</th>
                                    <td>단계마다 담당 변경</td>
                                    <td className="is-y">대표변호사 직접 검토</td>
                                    <td>사무소마다 다름</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p className="ex-src">
                        대한변호사협회 등록 기준 · 도산 전문분야 495명 ÷ 전체 38,234명 ={' '}
                        <span className="ex-nw">약 1.29% (2026.6)</span>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default SectionExpert;
