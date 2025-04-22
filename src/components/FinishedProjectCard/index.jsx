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

export default function FinishedProjectCard({
  title,
  vagas,
  horas,
  area,
  periodicidade,
  publicoAlvo,
  docenteResponsavel,
}) {
  return (
    <CardWrapper>
      <ProjectInfo>
        <Header>
          <Title>{title}</Title>
          <IconContainer>
            <img src={DoneIconGreen} alt="icon done green" />
          </IconContainer>
        </Header>
        <InfosContainer>
          <Column>
            <Row>
              Vagas: <span className="infos-text">{vagas}</span>
            </Row>
            <Row>
              Horas: <span className="infos-text">{horas}</span>
            </Row>
          </Column>

          <Column>
            <Row>
              Área: <span className="infos-text">{area}</span>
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
};
