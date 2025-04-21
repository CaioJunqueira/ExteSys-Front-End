import { GradientBackgroundWrapper } from "../../styles/GradientBackgroundWrapper";
import {
  LoginForm,
  Title,
  PasswordContainer,
  ForgotPassword,
  SignUpLink,
} from "./styled";
import LogoContainer from "../../components/LogoContainer";
import AuthenticationCard from "../../components/AuthenticationCard";
import GeneralInput from "../../components/GeneralInput";
import PurpleButton from "../../components/PurpleButton";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <>
      <GradientBackgroundWrapper>
        <LogoContainer />
        <AuthenticationCard>
          <LoginForm>
            <Title>Entre em sua conta</Title>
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
            <PasswordContainer>
              <ForgotPassword>Esqueceu a senha?</ForgotPassword>
            </PasswordContainer>
            <PurpleButton type="submit">Entrar</PurpleButton>
            <SignUpLink>
              Não possui uma conta? <Link to="/signup">Cadastre-se</Link>
            </SignUpLink>
          </LoginForm>
        </AuthenticationCard>
      </GradientBackgroundWrapper>
    </>
  );
}
