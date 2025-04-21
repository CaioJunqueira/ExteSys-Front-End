import { GradientBackgroundWrapper } from "../../styles/GradientBackgroundWrapper";
import {
  SignUpForm,
  Title,
  SignUpLink,
} from "./styled";
import LogoContainer from "../../components/LogoContainer";
import AuthenticationCard from "../../components/AuthenticationCard";
import GeneralInput from "../../components/GeneralInput";
import PurpleButton from "../../components/PurpleButton";
import { Link } from "react-router-dom";

export default function SignUp() {
  return (
    <>
      <GradientBackgroundWrapper>
        <LogoContainer />
        <AuthenticationCard>
          <SignUpForm>
            <Title>Crie sua conta</Title>
            <GeneralInput
              type="text"
              placeholder="Digite seu nome"
              label="Nome"
            />
            <GeneralInput
              type="email"
              placeholder="Digite seu e-mail"
              label="E-mail"
            />

            <GeneralInput
              type="password"
              placeholder="Digite sua senha"
              label="Senha"
            />
            <PurpleButton type="submit" margin="5px 0 0 0">Cadastrar-se</PurpleButton>
            <SignUpLink>
              Já possui uma conta? <Link to="/login">Faça Login</Link>
            </SignUpLink>
          </SignUpForm>
        </AuthenticationCard>
      </GradientBackgroundWrapper>
    </>
  );
}
