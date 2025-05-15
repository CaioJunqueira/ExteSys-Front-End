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

export default function ProjectCard({
  tema,
  vagasDisponiveis,
  cargaHoraria,
  areaDeAtuacao,
  periodicidade,
  publicoAlvo,
  docenteResponsavel,
  children,
  onViewDescription,
}) {
  return (
    <CardWrapper>
      <ProjectInfo>
        <Title>{tema}</Title>
        <InfosContainer>
          <Row>
            Área de atuação: <span className="infos-text">{areaDeAtuacao}</span>
          </Row>
          <Row>
            Vagas disponíveis:{" "}
            <span className="infos-text">{vagasDisponiveis}</span>
          </Row>
          <Row>
            Carga horária: <span className="infos-text">{cargaHoraria}</span>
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
        <DescriptionButton onClick={onViewDescription}/>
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
  onViewDescription: PropTypes.func.isRequired,
};
