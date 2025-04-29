import MainContentWrapper from "../../components/MainContentWrapper";
import ProjectCard from "../../components/ProjectCard";
import PurpleButton from "../../components/PurpleButton";
import QuestionMarkIcon from "../../assets/question-mark-icon-white.svg";
import EditProjectIcon from "../../assets/edit-icon-white.svg";
import DeleteButton from "../../components/DeleteButton";
import TrashCanIcon from "../../assets/trash-icon-red.svg";
import { useSelector } from "react-redux";

export default function AvailableProjects() {
  const { role } = useSelector((state) => state.auth);
  return (
    <>
      <MainContentWrapper>
        <ProjectCard
          title="Projeto de Robótica"
          vagas={10}
          horas={40}
          area="Tecnologia"
          periodicidade="Semanal"
          publicoAlvo="Alunos do ensino médio"
          docenteResponsavel="Prof. João Silva"
        >
          {role === "student" && (
            <PurpleButton
              icon={QuestionMarkIcon}
              width="270px"
              height="38px"
              fontSize="13px"
            >
              Demonstrar interesse
            </PurpleButton>
          )}

          {(role === "teacher" || role === "admin") && (
            <>
              <PurpleButton
                icon={EditProjectIcon}
                width="270px"
                height="38px"
                fontSize="13px"
              >
                Editar dados do projeto
              </PurpleButton>

              <DeleteButton
                icon={TrashCanIcon}
                width="270px"
                height="38px"
                fontSize="13px"
              >
                Excluir projeto
              </DeleteButton>
            </>
          )}
        </ProjectCard>
        <ProjectCard
          title="Projeto de Robótica"
          vagas={10}
          horas={40}
          area="Tecnologia"
          periodicidade="Semanal"
          publicoAlvo="Alunos do ensino médio"
          docenteResponsavel="Prof. João Silva"
        >
          {role === "student" && (
            <PurpleButton
              icon={QuestionMarkIcon}
              width="270px"
              height="38px"
              fontSize="13px"
            >
              Demonstrar interesse
            </PurpleButton>
          )}

          {(role === "teacher" || role === "admin") && (
            <>
              <PurpleButton
                icon={EditProjectIcon}
                width="270px"
                height="38px"
                fontSize="13px"
              >
                Editar dados do projeto
              </PurpleButton>

              <DeleteButton
                icon={TrashCanIcon}
                width="270px"
                height="38px"
                fontSize="13px"
              >
                Excluir projeto
              </DeleteButton>
            </>
          )}
        </ProjectCard>
        <ProjectCard
          title="Projeto de Robótica"
          vagas={10}
          horas={40}
          area="Tecnologia"
          periodicidade="Semanal"
          publicoAlvo="Alunos do ensino médio"
          docenteResponsavel="Prof. João Silva"
        >
          {role === "student" && (
            <PurpleButton
              icon={QuestionMarkIcon}
              width="270px"
              height="38px"
              fontSize="13px"
            >
              Demonstrar interesse
            </PurpleButton>
          )}

          {(role === "teacher" || role === "admin") && (
            <>
              <PurpleButton
                icon={EditProjectIcon}
                width="270px"
                height="38px"
                fontSize="13px"
              >
                Editar dados do projeto
              </PurpleButton>

              <DeleteButton
                icon={TrashCanIcon}
                width="270px"
                height="38px"
                fontSize="13px"
              >
                Excluir projeto
              </DeleteButton>
            </>
          )}
        </ProjectCard>
        <ProjectCard
          title="Projeto de Robótica"
          vagas={10}
          horas={40}
          area="Tecnologia"
          periodicidade="Semanal"
          publicoAlvo="Alunos do ensino médio"
          docenteResponsavel="Prof. João Silva"
        >
          {role === "student" && (
            <PurpleButton
              icon={QuestionMarkIcon}
              width="270px"
              height="38px"
              fontSize="13px"
            >
              Demonstrar interesse
            </PurpleButton>
          )}

          {(role === "teacher" || role === "admin") && (
            <>
              <PurpleButton
                icon={EditProjectIcon}
                width="270px"
                height="38px"
                fontSize="13px"
              >
                Editar dados do projeto
              </PurpleButton>

              <DeleteButton
                icon={TrashCanIcon}
                width="270px"
                height="38px"
                fontSize="13px"
              >
                Excluir projeto
              </DeleteButton>
            </>
          )}
        </ProjectCard>
        <ProjectCard
          title="Projeto de Robótica"
          vagas={10}
          horas={40}
          area="Tecnologia"
          periodicidade="Semanal"
          publicoAlvo="Alunos do ensino médio"
          docenteResponsavel="Prof. João Silva"
        >
          {role === "student" && (
            <PurpleButton
              icon={QuestionMarkIcon}
              width="270px"
              height="38px"
              fontSize="13px"
            >
              Demonstrar interesse
            </PurpleButton>
          )}

          {(role === "teacher" || role === "admin") && (
            <>
              <PurpleButton
                icon={EditProjectIcon}
                width="270px"
                height="38px"
                fontSize="13px"
              >
                Editar dados do projeto
              </PurpleButton>

              <DeleteButton
                icon={TrashCanIcon}
                width="270px"
                height="38px"
                fontSize="13px"
              >
                Excluir projeto
              </DeleteButton>
            </>
          )}
        </ProjectCard>
        <ProjectCard
          title="Projeto de Robótica"
          vagas={10}
          horas={40}
          area="Tecnologia"
          periodicidade="Semanal"
          publicoAlvo="Alunos do ensino médio"
          docenteResponsavel="Prof. João Silva"
        >
          {role === "student" && (
            <PurpleButton
              icon={QuestionMarkIcon}
              width="270px"
              height="38px"
              fontSize="13px"
            >
              Demonstrar interesse
            </PurpleButton>
          )}

          {(role === "teacher" || role === "admin") && (
            <>
              <PurpleButton
                icon={EditProjectIcon}
                width="270px"
                height="38px"
                fontSize="13px"
              >
                Editar dados do projeto
              </PurpleButton>

              <DeleteButton
                icon={TrashCanIcon}
                width="270px"
                height="38px"
                fontSize="13px"
              >
                Excluir projeto
              </DeleteButton>
            </>
          )}
        </ProjectCard>
      </MainContentWrapper>
    </>
  );
}
