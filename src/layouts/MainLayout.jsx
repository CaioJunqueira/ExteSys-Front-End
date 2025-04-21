import styled from "styled-components";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <Container>
      <Sidebar />
      <ContentWrapper>
        <Header />
        <PageContent>
          <Outlet />
        </PageContent>
      </ContentWrapper>
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  height: 100vh;
`;

const ContentWrapper = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const PageContent = styled.div`
  flex: 1;
  padding: 20px;
  overflow-y: auto;
`;
