import MainContentWrapper from "../../components/MainContentWrapper";
import GeneralInput from "../../components/GeneralInput";
import { SubmitContainer } from "./styled";
import PurpleButton from "../../components/PurpleButton";
import DividerLine from "../../components/DividerLine";

export default function ProjectSubmission() {
  return (
    <>
      <MainContentWrapper columnContent width="720px">
        <form action="submit">
          <SubmitContainer>
            <GeneralInput
              type="text"
              placeholder="Ex: Sustentabilidade"
              label="Tema do projeto"
              align
            />
            <DividerLine maxWidth="550px" />
            <GeneralInput
              type="text"
              placeholder="Ex: Eletrônica"
              label="Área de atuação"
              align
            />
            <DividerLine maxWidth="550px" />

            <GeneralInput
              type="text"
              placeholder="Ex: Formandos"
              label="Público-alvo"
              align
            />
            <DividerLine maxWidth="550px" />

            <GeneralInput
              type="text"
              placeholder="Ex: Professor João"
              label="Docente responsável"
              align
            />
            <DividerLine maxWidth="550px" />

            <GeneralInput
              type="text"
              placeholder="Ex: 15h semanais"
              label="Periodicidade"
              align
            />
            <DividerLine maxWidth="550px" />

            <GeneralInput
              type="text"
              placeholder="Ex: 15 vagas"
              label="Vagas disponíveis"
              align
            />
            <DividerLine maxWidth="550px" />

            <GeneralInput
              type="text"
              placeholder="Ex: 120h"
              label="Carga horária"
              align
            />
            <PurpleButton>Cadastrar projeto</PurpleButton>
          </SubmitContainer>
        </form>
      </MainContentWrapper>
    </>
  );
}
