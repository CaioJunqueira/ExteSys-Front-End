import {
  CardWrapper,
  ProjectInfo,
  Title,
  InfosContainer,
  Row,
  ButtonFooter,
} from "./styled";
import PropTypes from "prop-types";

export default function ProjectCard({
  title,
  vagas,
  horas,
  area,
  periodicidade,
  publicoAlvo,
  docenteResponsavel,
  children,
}) {
  return (
    <CardWrapper>
      <ProjectInfo>
        <Title>{title}</Title>
        <InfosContainer>
          <Row>
            Vagas: <span className="infos-text">{vagas}</span>
          </Row>
          <Row>
            Horas: <span className="infos-text">{horas}</span>
          </Row>
          <Row>
            Área: <span className="infos-text">{area}</span>
          </Row>
          <Row>
            Periodicidade: <span className="infos-text">{periodicidade}</span>
          </Row>
          <Row>
            Público-alvo: <span className="infos-text">{publicoAlvo}</span>
          </Row>
          <Row>
            Docente responsável:
            <span className="infos-text">{docenteResponsavel}</span>
          </Row>
        </InfosContainer>
      </ProjectInfo>
      <ButtonFooter>{children}</ButtonFooter>
    </CardWrapper>
  );
}

ProjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  vagas: PropTypes.number.isRequired,
  horas: PropTypes.number.isRequired,
  area: PropTypes.string.isRequired,
  periodicidade: PropTypes.string.isRequired,
  publicoAlvo: PropTypes.string.isRequired,
  docenteResponsavel: PropTypes.string.isRequired,
  children: PropTypes.node,
};
