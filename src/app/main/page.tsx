import Section1 from './sec1/section';
import SectionReviews from './secReviews/section';
import SectionAbout from './secAbout/section';
import SectionCases from './secCases/section';
import SectionVideos from './secVideos/section';
import SectionCalc from './secCalc/section';
import SectionExpert from './secExpert/section';
import Section3 from './sec3/section';
import Section4 from './sec4/section';
import Section7 from './sec7/section';
import Section8 from './sec8/section';
import Sheet from './components/sheet';
import LandingMotion from './components/landingMotion';

const MainPage = () => {
    return (
        <main>
            <Section1 />
            <SectionReviews />
            <SectionAbout />
            <SectionCases />
            <SectionVideos />
            <SectionCalc />
            <SectionExpert />
            <Section3 />
            <Section4 />
            <Section7 />
            <Section8 />
            <Sheet />
            <LandingMotion />
        </main>
    );
};

export default MainPage;
