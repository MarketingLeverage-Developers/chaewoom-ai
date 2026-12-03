'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CASES, REVIEWS } from '../data';

// 상세 창: 사례 "자세히 보기"(#case-1~6) · 후기 "더 많은 내용"(#review-1~12)
// 주소 끝에 #case-2 처럼 붙이면 바로 열리고, 뒤로 가기로 닫힘 (원본 시안 2 스크립트와 같은 동작)

type Open = { kind: 'case' | 'review'; i: number } | null;

const parseHash = (): Open => {
    const m = /^#(case|review)-(\d+)$/.exec(location.hash);
    if (!m) return null;
    const i = +m[2] - 1;
    const list = m[1] === 'case' ? CASES : REVIEWS;
    return i >= 0 && i < list.length ? { kind: m[1] as 'case' | 'review', i } : null;
};
// 주소 기록이 막힌 곳에서도 창은 열리고 닫히게
const hist = (fn: 'pushState' | 'replaceState', state: unknown, url: string) => {
    try {
        history[fn](state, '', url);
    } catch {}
};
const motionOn = () => document.documentElement.classList.contains('motion');

const CaseBody = ({ i }: { i: number }) => {
    const c = CASES[i];
    return (
        <>
            <h3 className="cd-title" id="sheet-title">
                {c.head}
            </h3>
            <blockquote className="cd-quote">
                {c.quote}
                <cite>{c.name} 님</cite>
            </blockquote>
            <div className="cd-grid">
                <div>
                    <section className="cd-row">
                        <h4>의뢰인 상황</h4>
                        <p>{c.situ}</p>
                    </section>
                    <section className="cd-row">
                        <h4>채움회생의 전략</h4>
                        <p>{c.plan}</p>
                    </section>
                    <section className="cd-row">
                        <h4>진행과정</h4>
                        <ol className="cd-steps">
                            {c.steps.map((s) => (
                                <li key={s}>
                                    <span>{s}</span>
                                </li>
                            ))}
                        </ol>
                    </section>
                    <section className="cd-row">
                        <h4>최종결과</h4>
                        <div className="cd-result">
                            <dl className="cd-box">
                                <b>변제계획안</b>
                                <div>
                                    <dt>총 채무액</dt>
                                    <dd>{c.total}</dd>
                                </div>
                                <div>
                                    <dt>월 변제금</dt>
                                    <dd>{c.month}</dd>
                                </div>
                                <div>
                                    <dt>변제 기간</dt>
                                    <dd>{c.period}</dd>
                                </div>
                                <div>
                                    <dt>탕감 금액</dt>
                                    <dd className="hl">{c.cut}</dd>
                                </div>
                            </dl>
                            <dl className="cd-box">
                                <b>법원 결정</b>
                                <div>
                                    <dt>사건번호</dt>
                                    <dd>{c.no}</dd>
                                </div>
                                <div>
                                    <dt>채무자</dt>
                                    <dd>{c.name}</dd>
                                </div>
                                <div>
                                    <dt>주문</dt>
                                    <dd>개인회생절차 개시</dd>
                                </div>
                                <div>
                                    <dt>결정</dt>
                                    <dd>{c.date}</dd>
                                </div>
                            </dl>
                        </div>
                    </section>
                </div>
                <figure className="cd-doc">
                    <img src={c.img} alt={`${c.court} 개인회생 개시 결정문`} width={550} height={620} />
                    <figcaption>개인회생 개시 결정문</figcaption>
                </figure>
            </div>
            <div className="cd-remain">
                <p>
                    전체 빚의 <b>{c.remain}%</b>만 갚으면 됩니다
                </p>
                <div className="cd-bar" aria-hidden="true">
                    <i style={{ width: `${c.remain}%` }}></i>
                </div>
                <div className="cd-legend">
                    <span>
                        총 채무액 <b>{c.total}</b>
                    </span>
                    <span>
                        총 변제액 <b>{c.paid}</b>
                    </span>
                </div>
            </div>
            <div className="cd-cta">
                <a className="pill pill-sm" href="#calc" data-sheet-go>
                    내 빚도 계산해 보기
                </a>
            </div>
        </>
    );
};

const ReviewBody = ({ i }: { i: number }) => {
    const r = REVIEWS[i];
    const n = REVIEWS.length;
    return (
        <>
            <h3 className="cd-title" id="sheet-title">
                {r.title}
            </h3>
            <p className="rv-d-name">{r.name}</p>
            <div className="rv-d-grid">
                <figure className="rv-paper">
                    <a href={r.full} target="_blank" rel="noopener">
                        <img src={r.full} alt={`${r.name} 자필 후기`} />
                    </a>
                    <figcaption>자필 후기 · 누르면 크게 볼 수 있어요</figcaption>
                </figure>
                <p className="rv-body">{r.body}</p>
            </div>
            <div className="rv-nav">
                <button type="button" data-rv-go={(i + n - 1) % n}>
                    ‹ 이전 후기
                </button>
                <span>
                    {i + 1} / {n}
                </span>
                <button type="button" data-rv-go={(i + 1) % n}>
                    다음 후기 ›
                </button>
            </div>
            <div className="cd-cta">
                <a className="pill pill-sm" href="#consult" data-sheet-go>
                    나도 상담 받아 보기
                </a>
            </div>
        </>
    );
};

const Sheet = () => {
    const ref = useRef<HTMLDialogElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const afterClose = useRef<string | null>(null); // 창을 닫은 뒤 이동할 곳 (#calc 등)
    const [open, setOpen] = useState<Open>(null);

    const goAfterClose = useCallback(() => {
        const sel = afterClose.current;
        afterClose.current = null;
        const t = sel ? document.querySelector(sel) : null;
        if (t) requestAnimationFrame(() => t.scrollIntoView({ behavior: motionOn() ? 'smooth' : 'auto' }));
    }, []);

    const render = useCallback((o: Open) => {
        setOpen(o);
        const d = ref.current;
        if (o && d && !d.open) d.showModal();
        if (scrollRef.current) scrollRef.current.scrollTop = 0;
    }, []);

    const shut = useCallback(() => {
        const d = ref.current;
        if (d?.open) d.close();
        setOpen(null);
        goAfterClose();
    }, [goAfterClose]);

    const closeSheet = useCallback(() => {
        if (!ref.current?.open) return;
        if (history.state && history.state.sheet) {
            history.back(); // popstate 에서 닫힘
            return;
        }
        hist('replaceState', null, location.pathname + location.search);
        shut();
    }, [shut]);

    const openSheet = useCallback(
        (kind: 'case' | 'review', i: number) => {
            const h = `#${kind}-${i + 1}`;
            if (ref.current?.open) hist('replaceState', history.state, h);
            else hist('pushState', { sheet: 1 }, h); // 뒤로 가기로 닫히게
            render({ kind, i });
        },
        [render]
    );

    useEffect(() => {
        const onPop = () => {
            const r = parseHash();
            if (r) render(r);
            else if (ref.current?.open) shut();
        };
        const onClick = (e: MouseEvent) => {
            const t = (e.target as Element).closest<HTMLElement>(
                '[data-case], [data-review], [data-rv-go], [data-sheet-go]'
            );
            if (!t) return;
            if (t.dataset.case) openSheet('case', +t.dataset.case);
            else if (t.dataset.review) openSheet('review', +t.dataset.review);
            else if (t.dataset.rvGo) openSheet('review', +t.dataset.rvGo);
            else {
                e.preventDefault();
                afterClose.current = t.getAttribute('href');
                closeSheet();
            }
        };
        addEventListener('popstate', onPop);
        document.addEventListener('click', onClick);
        const r = parseHash(); // 주소에 #case-2 등이 붙어 오면 바로 열기
        if (r) render(r);
        return () => {
            removeEventListener('popstate', onPop);
            document.removeEventListener('click', onClick);
        };
    }, [render, shut, openSheet, closeSheet]);

    const kicker = open
        ? open.kind === 'case'
            ? `개인회생 · ${CASES[open.i].court} · ${CASES[open.i].no} · ${CASES[open.i].date}`
            : '자필후기'
        : '';

    return (
        <dialog
            className="sheet"
            id="sheet"
            aria-labelledby="sheet-title"
            ref={ref}
            onCancel={(e) => {
                e.preventDefault(); // Esc
                closeSheet();
            }}
            onClick={(e) => {
                if (e.target === e.currentTarget) closeSheet(); // 바깥 누르면 닫힘
            }}
        >
            <div className="sheet-box">
                <div className="sheet-bar">
                    <span className="sheet-kicker">{kicker}</span>
                    <button className="sheet-close" type="button" aria-label="닫기" onClick={closeSheet}>
                        ✕
                    </button>
                </div>
                <div className="sheet-scroll" ref={scrollRef}>
                    {open?.kind === 'case' && <CaseBody i={open.i} />}
                    {open?.kind === 'review' && <ReviewBody i={open.i} />}
                </div>
            </div>
        </dialog>
    );
};

export default Sheet;
