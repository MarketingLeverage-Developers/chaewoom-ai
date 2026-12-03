'use client';
import { FormEvent, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import PrivacyAgreement from '@/headful/PrivacyAgreement/PrivacyAgreement';
import { generateToken } from '@/libs/utils/token';
import { useInquiryForm, normalizePhoneNumber, formatPhoneNumber, buildPhoneOverrides } from '@/libs/mleverageClient';
import { Eyebrow } from '../components/sectionHead';

// 3. 빚 탕감 계산기: 질문 5개 → 이름·연락처 → 분석 중(2초) → 완료
// 계산기 답은 관리자 문의 목록의 채무금액·월소득·소득형태·부양가족 칸으로 같이 보냄 (채무·소득은 만원 단위 숫자)

const JOBS = ['프리랜서', '사업자', '일용직 근무', '4대보험 직종', '기타'];
const FAMILY = ['0명', '1명', '2명', '3명', '4명 이상'];
const STEPS = 5;

const digits = (v: string) => v.replace(/\D/g, '');
const manwon = (n: number) => {
    const eok = Math.floor(n / 10000);
    const man = n % 10000;
    return '= ' + (eok ? eok + '억 ' : '') + (man ? man.toLocaleString('ko-KR') + '만 원' : eok ? '원' : '0원');
};
/** 010-0000-0000 모양으로 자동 하이픈 (서울 02 는 앞 두 자리) */
const hyphenPhone = (v: string) => {
    const d = digits(v).slice(0, 11);
    const k = d.startsWith('02') ? 2 : 3;
    if (d.length <= k) return d;
    if (d.length <= k + 4) return d.slice(0, k) + '-' + d.slice(k);
    return d.slice(0, k) + '-' + d.slice(k, d.length - 4) + '-' + d.slice(-4);
};
const splitPhone = (v: string) => {
    const d = digits(v).slice(0, 11);
    const k = d.startsWith('02') ? 2 : 3;
    const rest = d.slice(k);
    return {
        first: d.slice(0, k),
        middle: rest.length > 4 ? rest.slice(0, -4) : '',
        last: rest.length > 4 ? rest.slice(-4) : rest,
    };
};
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const phoneField = (key: string, label: string) => ({
    key,
    label,
    required: true,
    normalize: (raw: string) => normalizePhoneNumber(raw),
});

const SectionCalc = () => {
    const router = useRouter();
    const token = generateToken();
    const cardRef = useRef<HTMLDivElement>(null);
    const result = useRef<'ok' | 'fail' | null>(null);
    const [step, setStep] = useState(0);
    const [back, setBack] = useState(false);
    const [view, setView] = useState<'form' | 'wait' | 'done'>('form');
    const [err, setErr] = useState('');
    const [debt, setDebt] = useState('');
    const [income, setIncome] = useState('');
    const [job, setJob] = useState('');
    const [family, setFamily] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [agree, setAgree] = useState(true);

    const { handleSubmit, setFieldValue, isSubmitting } = useInquiryForm({
        inquiryType: 'MESSAGE',
        conversionPage: '메인',
        conversionPosition: '하단',
        fields: [
            { key: 'name', label: '이름', required: true, defaultValue: '' },
            phoneField('firstPhone', '연락처 앞자리'),
            phoneField('middlePhone', '연락처 중간자리'),
            phoneField('lastPhone', '연락처 끝자리'),
            { key: 'debtAmount', label: '채무금액(만원)', defaultValue: '' },
            { key: 'netIncome', label: '월 평균 소득(만원)', defaultValue: '' },
            { key: 'incomeType', label: '소득형태', defaultValue: '' },
            { key: 'dependentCount', label: '부양가족 수', defaultValue: '' },
        ],
        transformPayload: (currentValues) => ({
            ...buildPhoneOverrides(currentValues, formatPhoneNumber),
            inquireLocation: '탕감 계산기',
        }),
        // handleSubmit 은 실패해도 던지지 않고 이 두 곳으로만 알려 줌
        onSuccess: () => {
            result.current = 'ok';
        },
        onError: () => {
            result.current = 'fail';
        },
    });

    const set = (key: string, value: string) => setFieldValue(key, value);

    const onNumber = (v: string, setter: (s: string) => void, key: string) => {
        const d = digits(v).replace(/^0+(?=\d)/, '').slice(0, 7);
        setter(d ? Number(d).toLocaleString('ko-KR') : '');
        set(key, d);
        setErr('');
    };

    const goStep = (n: number, isBack = false) => {
        setStep(n);
        setBack(isBack);
        setErr('');
        // 숫자 질문은 바로 입력할 수 있게
        if (!isBack && n < 2)
            requestAnimationFrame(() =>
                cardRef.current
                    ?.querySelector<HTMLInputElement>(`.calc-step:nth-of-type(${n + 1}) input`)
                    ?.focus({ preventScroll: true })
            );
    };

    const checkStep = (n: number): true | string => {
        if (n === 0) return Number(digits(debt)) > 0 || '채무금액을 입력해 주세요.';
        if (n === 1) return digits(income) !== '' || '월 평균 소득을 입력해 주세요. 소득이 없으면 0을 입력해 주세요.';
        if (n === 2) return !!job || '소득형태를 선택해 주세요.';
        if (n === 3) return !!family || '부양가족 수를 선택해 주세요.';
        if (!name.trim()) return '이름을 입력해 주세요.';
        if (digits(phone).length < 10) return '연락처를 다시 확인해 주세요.';
        if (!agree) return '개인정보 수집·이용에 동의해 주세요.';
        return true;
    };

    const submit = async () => {
        if (isSubmitting) return;
        setView('wait');
        result.current = null;
        await Promise.all([handleSubmit(), sleep(2000)]);
        if (result.current !== 'ok') {
            setView('form');
            setErr('전송에 실패했어요. 잠시 후 다시 시도하거나 전화로 문의해 주세요.');
            return;
        }
        if (process.env.NEXT_PUBLIC_ENV === 'prod') {
            router.push(`/complete?token=${token}`);
            return;
        }
        setView('done');
    };

    const onSubmit = (e?: FormEvent) => {
        e?.preventDefault();
        const ok = checkStep(step);
        if (ok !== true) {
            setErr(ok);
            return;
        }
        if (step < STEPS - 1) goStep(step + 1);
        else submit();
    };

    // 보기를 고르면 잠깐 뒤 다음 질문으로
    const pick = (key: string, value: string, setter: (s: string) => void, at: number) => {
        setter(value);
        set(key, value);
        setErr('');
        setTimeout(() => setStep((cur) => (cur === at ? (setBack(false), at + 1) : cur)), 260);
    };

    const reset = () => {
        setDebt('');
        setIncome('');
        setJob('');
        setFamily('');
        setName('');
        setPhone('');
        setAgree(true);
        ['name', 'firstPhone', 'middlePhone', 'lastPhone', 'debtAmount', 'netIncome', 'incomeType', 'dependentCount'].forEach(
            (k) => set(k, '')
        );
        setView('form');
        goStep(0, true);
    };

    const stepClass = (n: number) => `calc-step${step === n ? ' is-on' : ''}${step === n && back ? ' back' : ''}`;
    const debtNum = Number(digits(debt));
    const incomeNum = digits(income);

    return (
        <section className="section calc" id="calc">
            <div className="container calc-grid">
                <div className="reveal">
                    <Eyebrow num="03" label="탕감 계산기" />
                    <h2 className="s-title">
                        빚 탕감 가능금액
                        <br />
                        <span className="grad-text">지금 바로 확인해 보세요!</span>
                    </h2>
                    <p className="calc-lead">
                        복잡한 서류 없이
                        <br />
                        <span className="blue">1분 만에 끝내는</span>
                        <br />
                        나의 빚 탕감 계산기
                    </p>
                </div>
                <div className="calc-card reveal" ref={cardRef}>
                    <div className="calc-prog">
                        <span>
                            질문 <b>{step + 1}</b> / {STEPS}
                        </span>
                        <span className="calc-bar" aria-hidden="true">
                            <i style={{ width: `${((step + 1) / STEPS) * 100}%` }}></i>
                        </span>
                    </div>
                    <form className="calc-form" noValidate onSubmit={onSubmit} hidden={view !== 'form'}>
                        <fieldset className={stepClass(0)}>
                            <legend>
                                <span className="calc-no">QUESTION 01</span>
                                <span className="calc-q">채무금액이 얼마인가요?</span>
                            </legend>
                            <label className="calc-num">
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete="off"
                                    placeholder="2000"
                                    aria-label="채무금액 (만원 단위)"
                                    value={debt}
                                    onChange={(e) => onNumber(e.target.value, setDebt, 'debtAmount')}
                                />
                                <span>만원</span>
                            </label>
                            <p className="calc-hint">만원 단위로 입력해주세요 (예: 2,000만원 → 2000)</p>
                            <p className="calc-read" aria-live="polite">
                                {debt ? manwon(debtNum) : ''}
                            </p>
                        </fieldset>
                        <fieldset className={stepClass(1)}>
                            <legend>
                                <span className="calc-no">QUESTION 02</span>
                                <span className="calc-q">월 평균 소득(세후)은 얼마인가요?</span>
                            </legend>
                            <label className="calc-num">
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete="off"
                                    placeholder="250"
                                    aria-label="월 평균 소득 (만원 단위)"
                                    value={income}
                                    onChange={(e) => onNumber(e.target.value, setIncome, 'netIncome')}
                                />
                                <span>만원</span>
                            </label>
                            <p className="calc-hint">만원 단위로 입력해주세요 (예: 250만원 → 250)</p>
                            <p className="calc-read" aria-live="polite">
                                {income ? manwon(Number(incomeNum)) : ''}
                            </p>
                        </fieldset>
                        <fieldset className={stepClass(2)}>
                            <legend>
                                <span className="calc-no">QUESTION 03</span>
                                <span className="calc-q">소득형태를 선택해주세요</span>
                            </legend>
                            <div className="calc-opts">
                                {JOBS.map((v) => (
                                    <label className="calc-opt" key={v}>
                                        <input
                                            type="radio"
                                            name="job"
                                            value={v}
                                            checked={job === v}
                                            onChange={() => pick('incomeType', v, setJob, 2)}
                                        />
                                        <span>{v}</span>
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                        <fieldset className={stepClass(3)}>
                            <legend>
                                <span className="calc-no">QUESTION 04</span>
                                <span className="calc-q">주민등록상 부양가족은 몇 명 인가요?</span>
                            </legend>
                            <div className="calc-opts">
                                {FAMILY.map((v) => (
                                    <label className="calc-opt" key={v}>
                                        <input
                                            type="radio"
                                            name="family"
                                            value={v}
                                            checked={family === v}
                                            onChange={() => pick('dependentCount', v, setFamily, 3)}
                                        />
                                        <span>{v}</span>
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                        <fieldset className={stepClass(4)}>
                            <legend>
                                <span className="calc-no">QUESTION 05</span>
                                <span className="calc-q">자가 진단 결과 받기</span>
                            </legend>
                            <ul className="calc-gets">
                                <li>자가진단 결과</li>
                                <li>최대 탕감 금액 확인</li>
                                <li>무료 법률 조언</li>
                            </ul>
                            <div className="calc-fields">
                                <input
                                    className="input"
                                    autoComplete="name"
                                    placeholder="이름"
                                    aria-label="이름"
                                    value={name}
                                    onChange={(e) => {
                                        setName(e.target.value);
                                        set('name', e.target.value);
                                        setErr('');
                                    }}
                                />
                                <input
                                    className="input"
                                    type="tel"
                                    inputMode="tel"
                                    autoComplete="tel"
                                    placeholder="연락처 (010-0000-0000)"
                                    aria-label="연락처"
                                    value={phone}
                                    onChange={(e) => {
                                        const v = hyphenPhone(e.target.value);
                                        setPhone(v);
                                        const p = splitPhone(v);
                                        set('firstPhone', p.first);
                                        set('middlePhone', p.middle);
                                        set('lastPhone', p.last);
                                        setErr('');
                                    }}
                                />
                            </div>
                            <div className="calc-agree">
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={agree}
                                        onChange={(e) => {
                                            setAgree(e.target.checked);
                                            setErr('');
                                        }}
                                    />{' '}
                                    개인정보 수집·이용 동의 (필수)
                                </label>
                                <PrivacyAgreement title="내용보기" decoration="underline" trigger={13} color="#5A5B63" />
                            </div>
                        </fieldset>
                        <p className="calc-err" aria-live="polite">
                            {err}
                        </p>
                        <div className="calc-nav">
                            <button
                                className="calc-prev"
                                type="button"
                                hidden={step === 0}
                                onClick={() => goStep(Math.max(0, step - 1), true)}
                            >
                                ← 이전
                            </button>
                            <button className="pill calc-next" type="submit" disabled={isSubmitting}>
                                {step === STEPS - 1 ? '제출하기 →' : '다음 →'}
                            </button>
                        </div>
                    </form>
                    <div className="calc-wait" hidden={view !== 'wait'}>
                        <span className="calc-spin" aria-hidden="true"></span>
                        <b>고객님의 정보를 분석하고 있습니다</b>
                        <small>잠시만 기다려주세요...</small>
                    </div>
                    <div className="calc-done" hidden={view !== 'done'} aria-live="polite">
                        <img src="/assets/icons/check.svg" alt="" />
                        <b>고생하셨습니다!</b>
                        <small>
                            진단 결과를 토대로
                            <br />
                            전문 상담사가 연락드리겠습니다
                        </small>
                        <button className="calc-again" type="button" onClick={reset}>
                            처음부터 다시 하기
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SectionCalc;
