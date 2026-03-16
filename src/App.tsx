import {
    Link, useResolvedPath, useMatch, BrowserRouter, Routes, Route
} from "react-router-dom";
import type { LinkProps } from "react-router-dom";
import styled from "styled-components";

import TestCompo from "./components/TestCompo";

// customized li
const StyledLi=styled.li`
    margin: 0 auto;
    &.active {
        background-color: red;  // 即使在 styled component 里写也不要加引号
    }
`;

// customized li+Link
function CustomLink(props:LinkProps) {
    const resolvedPath = useResolvedPath(props.to);
    // 注意：useMatch() 只有匹配成功才返回 object, 失败返回 null
    const isActive = useMatch({path:resolvedPath.pathname, end:true});

    return(
        <StyledLi className={isActive ? "active" : ""} >
            <Link to={props.to}>
                {props.children}
            </Link>
        </StyledLi>
    )
}

// nav
function Nav() {
    return(
        <nav>
            <ul>
                <CustomLink to={"/"}>Root</CustomLink>
                <CustomLink to={"/foo1"}>Foo1</CustomLink>
                <CustomLink to={"/foo2"}>Foo2</CustomLink>
            </ul>
        </nav>
    )
}

// pages
function Page() {
    return <h1>Hi Page!</h1>
}

function Foo1() {
    return <h1>Hi Foo1!</h1>
}

function Foo2() {
    return <h1>Hi Foo2!</h1>
}

function App() {
    return (
        <>
            <BrowserRouter>
                <Nav />
                <Routes>
                    <Route path={"/"} element={<Page />}/>
                    <Route path={"/foo1"} element={<Foo1 />}/>
                    <Route path={"/foo2"} element={<Foo2 />}/>
                </Routes>
                <TestCompo />
            </BrowserRouter>
        </>
    )
}

export default App;