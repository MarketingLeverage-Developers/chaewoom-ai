'use client';
import { useCallback, useEffect, useRef } from 'react';
import SectionHead from '../components/sectionHead';
import { REVIEWS } from '../data';

// 10. 실제 후기: 자필후기 12건 카드 (누르면 상세 창 #review-1~12, components/sheet.tsx)
// 버튼으로 넘기기 + 진행 막대. 3.2초마다 저절로 넘어가는 건 motion.ts (만지고 6초 동안·마우스가 올라가 있으면 쉼)
const SectionReviews = () => {
    const trackRef = useRef<HTMLDivElement>(null);
    const barRef = useRef<HTMLElement>(null);

    const step = () => {
        const t = trackRef.current!;
        return (t.children[0] as HTMLElement).offsetWidth + (parseFloat(getComputedStyle(t).columnGap) || 20);
    };
    const at = () => Math.round(trackRef.current!.scrollLeft / step());
    const go = (n: number) => {
        const t = trackRef.current!;
        const last = Math.ceil((t.scrollWidth - t.clientWidth - 1) / step());
        if (n > last) n = 0;
        if (n < 0) n = last;
        const smooth = document.documentElement.classList.contains('motion');
        t.scrollTo({ left: n * step(), behavior: smooth ? 'smooth' : 'auto' });
    };

    const sync = useCallback(() => {
        const t = trackRef.current;
        const b = barRef.current;
        if (!t || !b) return;
        b.style.width = Math.min(100, ((t.scrollLeft + t.clientWidth) / t.scrollWidth) * 100) + '%';
    }, []);

    useEffect(() => {
        const t = trackRef.current!;
        t.addEventListener('scroll', sync, { passive: true });
        addEventListener('resize', sync);
        sync();
        return () => {
            t.removeEventListener('scroll', sync);
            removeEventListener('resize', sync);
        };
    }, [sync]);

    return (
        <section className="section reviews" id="reviews">
            <div className="container">
                <div className="s-head reveal">
                    <div>
                        <p className="eyebrow">
                            <b>10</b>실제 후기
                        </p>
                        <h2 className="s-title">
                            <span className="grad-text">채무 최대 95% 탕감</span>,
                            <br />
                            채움회생과 함께 다시 시작한 이야기
                        </h2>
                    </div>
                    <p className="s-desc">당신의 새 출발에 든든한 조력가가 되어 드리겠습니다.</p>
                </div>
                <div className="rv-wrap reveal" data-rv>
                    <div className="rv-track" data-rv-track ref={trackRef}>
                        {REVIEWS.map((r, i) => (
                            <article className="rv-card" key={r.thumb}>
                                <button className="rv-open" type="button" data-review={i}>
                                    <span className="rv-top">
                                        <span className="rv-cat">자필후기</span>
                                        <span className="rv-client">{r.name}</span>
                                    </span>
                                    <span className="rv-img">
                                        <img
                                            src={r.thumb}
                                            alt={`${r.name} 자필 후기`}
                                            width={600}
                                            height={600}
                                            loading="lazy"
                                        />
                                    </span>
                                    <span className="rv-title">{r.title}</span>
                                    <span className="rv-excerpt">{r.body.replace(/\s+/g, ' ').slice(0, 92)}…</span>
                                    <span className="rv-more">더 많은 내용 &gt;</span>
                                </button>
                            </article>
                        ))}
                    </div>
                    <div className="rv-ctrl">
                        <button type="button" data-rv-prev aria-label="이전 후기" onClick={() => go(at() - 1)}>
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 18 18"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            >
                                <path d="M11 4L6 9l5 5" />
                            </svg>
                        </button>
                        <span className="rv-prog" aria-hidden="true">
                            <i ref={barRef}></i>
                        </span>
                        <button type="button" data-rv-next aria-label="다음 후기" onClick={() => go(at() + 1)}>
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 18 18"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            >
                                <path d="M7 4l5 5-5 5" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SectionReviews;
