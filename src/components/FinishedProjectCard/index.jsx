import {
  CardWrapper,
  ProjectInfo,
  Header,
  Title,
  InfosContainer,
  Row,
  Column,
  IconContainer,
} from "./styled";
import DoneIconGreen from "../../assets/done-icon-green.svg";

import PropTypes from "prop-types";
import DescriptionButton from "../DescriptionButton";

export default function FinishedProjectCard({
  tema,
  areaDeAtuacao,
  vagasDisponiveis,
  cargaHoraria,
  periodicidade,
  publicoAlvo,
  docenteResponsavel,
  onViewDescription,
}) {
  return (
    <CardWrapper>
      <ProjectInfo>
        <Header>
          <Title>{tema}</Title>
          <IconContainer>
            <img src={DoneIconGreen} alt="icon done green" />
          </IconContainer>
        </Header>
        <InfosContainer>
          <Column>
            <Row>
              Área de atuação: <span className="infos-text">{areaDeAtuacao}</span>
            </Row>

            <Row>
              Carga horária: <span className="infos-text">{cargaHoraria}</span>
            </Row>
          </Column>

          <Column>
            <Row>
              Vagas disponíveis:{" "}
              <span className="infos-text">{vagasDisponiveis}</span>
            </Row>
            <Row>
              Periodicidade: <span className="infos-text">{periodicidade}</span>
            </Row>
          </Column>

          <Column>
            <Row>
              Público-alvo: <span className="infos-text">{publicoAlvo}</span>
            </Row>
            <Row>
              Docente responsável:
              <span className="infos-text">{docenteResponsavel}</span>
            </Row>
          </Column>
        </InfosContainer>
        <DescriptionButton onClick={onViewDescription}/>
      </ProjectInfo>
    </CardWrapper>
  );
}

FinishedProjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  vagas: PropTypes.number.isRequired,
  horas: PropTypes.number.isRequired,
  area: PropTypes.string.isRequired,
  periodicidade: PropTypes.string.isRequired,
  publicoAlvo: PropTypes.string.isRequired,
  docenteResponsavel: PropTypes.string.isRequired,
  onViewDescription: PropTypes.func.isRequired,
};
