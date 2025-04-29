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
import InfoModal from "../../components/Modals/InfoModal";
import GeneralErrorMessage from "../../components/GeneralErrorMessage";
import InputContainer from "../../components/InputContainer";
import ErrorMessage from "../../components/ErrorMessage";

import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../../store/slices/authSlice";
import api from "../../services/axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  useEffect(() => {
    if (location.state && location.state.successModal) {
      setShowModal(true);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, navigate]);

  const handleCloseModal = () => setShowModal(false);

  async function handleSubmit(event) {
    event.preventDefault();

    let formErrors = {};
    let formIsValid = true;

    if (!email) {
      formErrors.email = "E-mail não pode estar vazio.";
      formIsValid = false;
    }

    if (!password) {
      formErrors.password = "Senha não pode estar vazia.";
      formIsValid = false;
    }

    if (!formIsValid) {
      setErrors(formErrors);
      return;
    }

    setServerError("");
    setIsLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      if (response.status === 200) {
        const user = response.data.user;

        if (user.role === "admin") {
          dispatch(
            login({
              user: user,
              userId: user.user_id,
              role: "admin",
              token: response.data.accessToken,
            })
          );
          navigate("/home", { state: { successModal: true } });
        } else if (user.role === "teacher") {
          dispatch(
            login({
              user: user,
              userId: user.user_id,
              role: "teacher",
              token: response.data.accessToken,
            })
          );
          navigate("/home", { state: { successModal: true } });
        } else if (user.role === "student") {
          dispatch(
            login({
              user: user,
              userId: user.user_id,
              role: "student",
              token: response.data.accessToken,
            })
          );
          navigate("/home", { state: { successModal: true } });
        }
      }
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      setServerError("Credenciais inválidas. Verifique seu e-mail e senha.");
    } finally {
      setIsLoading(false);
    }
  }

  const handleErrorClose = () => {
    setServerError("");
  };

  return (
    <>
      {showModal && (
        <InfoModal
          title="Cadastro realizado com sucesso!"
          text="Agora você pode acessar sua conta normalmente."
          closeModal={handleCloseModal}
          duration={1500}
        />
      )}

      <GradientBackgroundWrapper>
        <LogoContainer />
        <AuthenticationCard>
          <form onSubmit={handleSubmit}>
            <LoginForm>
              <Title>Entre em sua conta</Title>
              <InputContainer>
                <GeneralInput
                  value={email}
                  type="email"
                  placeholder="Digite seu e-mail"
                  label="E-mail"
                  error={errors.email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email)
                      setErrors((prev) => ({ ...prev, email: null }));
                  }}
                />
                {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
              </InputContainer>

              <InputContainer>
                <GeneralInput
                  value={password}
                  type="password"
                  placeholder="Digite sua senha"
                  label="Senha"
                  error={errors.password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password)
                      setErrors((prev) => ({ ...prev, password: null }));
                  }}
                />
                {errors.password && (
                  <ErrorMessage>{errors.password}</ErrorMessage>
                )}
              </InputContainer>

              <PasswordContainer>
                <ForgotPassword>Esqueceu a senha?</ForgotPassword>
              </PasswordContainer>

              {serverError && (
                <GeneralErrorMessage onClose={handleErrorClose}>
                  {serverError}
                </GeneralErrorMessage>
              )}
              <PurpleButton type="submit" loading={isLoading}>
                Entrar
              </PurpleButton>
              <SignUpLink>
                Não possui uma conta? <Link to="/signup">Cadastre-se</Link>
              </SignUpLink>
            </LoginForm>
          </form>
        </AuthenticationCard>
      </GradientBackgroundWrapper>
    </>
  );
}
