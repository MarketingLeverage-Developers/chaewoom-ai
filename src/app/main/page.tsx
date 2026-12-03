import Section1 from './sec1/section';
import Section2 from './sec2/section';
import SectionCases from './secCases/section';
import SectionCalc from './secCalc/section';
import SectionExpert from './secExpert/section';
import SectionVideos from './secVideos/section';
import SectionAbout from './secAbout/section';
import Section3 from './sec3/section';
import Section4 from './sec4/section';
import Section5 from './sec5/section';
import SectionReviews from './secReviews/section';
import Section6 from './sec6/section';
import Section7 from './sec7/section';
import Section8 from './sec8/section';
import Sheet from './components/sheet';
import LandingMotion from './components/landingMotion';

// 순서 = 원본 시안 2 섹션 번호 (01 맞춤 안내 → 12 자주 묻는 질문 → 마지막 상담)
const MainPage = () => {
    return (
        <main>
            <Section1 />
            <Section2 />
            <SectionCases />
            <SectionCalc />
            <SectionExpert />
            <SectionVideos />
            <SectionAbout />
            <Section3 />
            <Section4 />
            <Section5 />
            <SectionReviews />
            <Section6 />
            <Section7 />
            <Section8 />
            <Sheet />
            <LandingMotion />
        </main>
    );
};

export default MainPage;
