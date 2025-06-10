import DescriptionButton from "../DescriptionButton";
import {
  CardWrapper,
  ProjectInfo,
  Title,
  InfosContainer,
  Row,
  ButtonFooter,
} from "./styled";
import PropTypes from "prop-types";

export default function ProposalCard({
  descricao,
  children,
}) {
  return (
    <CardWrapper>
      <ProjectInfo>
        <Title>Descrição da proposta:</Title>
        <InfosContainer>
          <Row>
            <span className="infos-text">{descricao}</span>
          </Row>
        </InfosContainer>
      </ProjectInfo>
      <ButtonFooter>{children}</ButtonFooter>
    </CardWrapper>
  );
}

ProposalCard.propTypes = {
  descricao: PropTypes.string.isRequired,
  children: PropTypes.node,
  onViewDescription: PropTypes.func.isRequired,
};
