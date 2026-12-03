import Form from '@/app/(components)/common/form';
import Footer from '@/app/(components)/common/footer';
import { FormProvider } from '@/app/(components)/formProvider';

// 13. 마지막 상담: 파란 판 + 체크 3개 + 흰 신청 카드, 오른쪽에 대표변호사(판 위로 솟음, 이름표) + 바닥글
const Section8 = () => {
    return (
        <section className="section final" id="consult">
            <div className="container">
                <div className="fa reveal">
                    <div className="fa-deco" aria-hidden="true">
                        <i className="d1"></i>
                        <i className="d2"></i>
                    </div>
                    <div className="fa-copy">
                        <h2 className="s-title">
                            나에게 맞는 해결 방법
                            <br />
                            지금 <span className="blue">무료로</span> 상담받아 보세요
                        </h2>
                        <ul className="fa-trust ck-list">
                            <li style={{ '--i': 0 } as React.CSSProperties}>첫 진단·상담 비용 없음</li>
                            <li style={{ '--i': 1 } as React.CSSProperties}>상담 내용 비밀 보장</li>
                            <li style={{ '--i': 2 } as React.CSSProperties}>대표변호사 직접 검토</li>
                        </ul>
                        <FormProvider inquireLocation="마지막 섹션">
                            <Form />
                        </FormProvider>
                    </div>
                    <figure className="fa-who">
                        <img
                            src="/assets/lawyer/cheon-chanhee.webp"
                            alt="천찬희 대표변호사"
                            width={575}
                            height={815}
                            loading="lazy"
                        />
                        <figcaption>
                            <small>도산 전문분야 등록 변호사</small>
                            <b>
                                <span>천찬희</span> 대표변호사
                            </b>
                        </figcaption>
                    </figure>
                </div>

                <Footer />
            </div>
        </section>
    );
};

export default Section8;
