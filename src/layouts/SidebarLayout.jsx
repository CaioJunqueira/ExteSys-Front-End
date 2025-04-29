import styled from "styled-components";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import LogoBackground from "../components/LogoBackground";

export default function SidebarLayout() {
  return (
    <Container>
      <Sidebar />
      <PageContent>
        <LogoBackground />
        <Outlet />
      </PageContent>
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  height: 100vh;
`;

const PageContent = styled.div`
  display: flex;
  flex: 1;
  justify-content: center;
  position: relative;
  overflow-y: hidden;
`;
