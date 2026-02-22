import React, {useState, useRef, useEffect} from 'react';

const Collapsible = ({title, Component}) => {
    const [open, setOpen] = useState(false);
    const contentRef = useRef(null);

    const toggle = () => {
        setOpen(!open);
    };

    useEffect(() => {
        if (contentRef.current) {
            contentRef.current.style.height = open ? `${contentRef.current.scrollHeight}px` : '0px';
        }
    }, [open]);

    return (
        <div className={"Collapsible"}>
            <h3 className={"title"} onClick={toggle}>
                <a className={"titleContent"}>{title}</a>
                <a className={"icon"}>{open ? 'expand_less' : 'expand_more'}</a>
            </h3>
            <div
                ref={contentRef}
                className={`content ${open ? 'expanded' : ''}`}
            >
                {open && <div>{Component}</div>}
            </div>
        </div>
    );
}

export default Collapsible;