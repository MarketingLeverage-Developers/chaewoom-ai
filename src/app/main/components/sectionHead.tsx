import type { ReactNode } from 'react';

type Props = {
    title: ReactNode;
    desc?: ReactNode;
};

const SectionHead = ({ title, desc }: Props) => (
    <div className="s-head reveal">
        <div>
            <h2 className="s-title">{title}</h2>
        </div>
        {desc && <p className="s-desc">{desc}</p>}
    </div>
);

export default SectionHead;
