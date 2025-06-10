import { GradientBackgroundWrapper } from "../../styles/GradientBackgroundWrapper";
import {
  SignUpForm,
  Title,
  SignUpLink,
  StepButtonContainer,
  EmailInfo,
} from "./styled";
import LogoContainer from "../../components/LogoContainer";
import AuthenticationCard from "../../components/AuthenticationCard";
import GeneralInput from "../../components/GeneralInput";
import PurpleButton from "../../components/PurpleButton";
import ErrorMessage from "../../components/ErrorMessage";
import GeneralErrorMessage from "../../components/GeneralErrorMessage";
import InputContainer from "../../components/InputContainer";

import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import isEmail from "validator/lib/isEmail";
import api from "../../services/axios";
import OTPInput from "../../components/OTPInput";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [tempId, setTempId] = useState(null);

  const [currentStep, setCurrentStep] = useState(1);

  const navigate = useNavigate();

  const validateStep = () => {
    let formErrors = {};
    let formIsValid = true;

    if (currentStep === 1) {
      // Validação do nome
      if (!name.trim()) {
        formErrors.name = "Nome não pode estar vazio.";
        formIsValid = false;
      } else if (!/^[a-zA-ZÀ-ÖØ-öø-ÿ\s]+$/.test(name)) {
        // Permite apenas letras, espaços e acentos
        formErrors.name = "Nome deve conter apenas letras e espaços.";
        formIsValid = false;
      } else if (name.length < 6 || name.length > 100) {
        formErrors.name = "Nome deve ter entre 6 e 100 caracteres.";
        formIsValid = false;
      }

      // Validação do e-mail
      if (!email) {
        formErrors.email = "E-mail não pode estar vazio.";
        formIsValid = false;
      } else if (!isEmail(email)) {
        formErrors.email = "E-mail inválido.";
        formIsValid = false;
      } else {
        const allowedDomains = [
          "admin.com",
          "alunos.utfpr.edu.br",
          "professores.utfpr.edu.br",
          "utfpr.edu.br",
        ];
        const emailDomain = email.split("@")[1];

        if (!allowedDomains.includes(emailDomain)) {
          formErrors.email = "Domínio de e-mail não permitido.";
          formIsValid = false;
        }
      }
    } else if (currentStep === 2) {
      if (!verificationCode || verificationCode.length !== 6) {
        formErrors.verificationCode = "Código inválido. Digite os 6 dígitos.";
        formIsValid = false;
      }
    } else if (currentStep === 3) {
      // Validação da senha
      const specialCharPattern = /[!@#$%^&*(),.?":{}|<>]/;

      if (!password) {
        formErrors.password = "Senha não pode estar vazia.";
        formIsValid = false;
      } else if (password.length <= 8) {
        formErrors.password = "Senha deve ter mais de 8 caracteres.";
        formIsValid = false;
      } else if (!specialCharPattern.test(password)) {
        formErrors.password =
          "Senha deve conter pelo menos um caractere especial.";
        formIsValid = false;
      }
    }

    setErrors(formErrors);
    return formIsValid;
  };

  const handleNextStep = async () => {
    if (!validateStep()) return;

    if (currentStep === 1) {
      try {
        setIsLoading(true);
        const response = await api.post("/verify-email", { email });
        setTempId(response.data.tempId);
        setCurrentStep(2);
      } catch {
        setServerError(
          "Erro ao enviar código de verificação. Tente novamente."
        );
      } finally {
        setIsLoading(false);
      }
    } else if (currentStep === 2) {
      try {
        setIsLoading(true);
        await api.post("/verify-code", { tempId, code: verificationCode });
        setCurrentStep(3);
      } catch (error) {
        if (error.response && error.response.status === 400) {
          setServerError("Código inválido ou expirado.");
          GeneralErrorMessage("Código inválido ou expirado.");
        }
        setServerError("Código inválido ou expirado.");
      } finally {
        setIsLoading(false);
      }
    }
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validateStep()) return;

    setIsLoading(true);

    try {
      const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);

      // Define o role baseado no domínio do e-mail
      const emailDomain = email.split("@")[1];
      let role = "";

      if (emailDomain === "admin.com") {
        role = "admin";
      } else if (emailDomain === "alunos.utfpr.edu.br") {
        role = "student";
      } else if (
        emailDomain === "professores.utfpr.edu.br" ||
        emailDomain === "utfpr.edu.br"
      ) {
        role = "teacher";
      }

      // Dados do formulário
      const data = {
        name: capitalizedName,
        email,
        password,
        role,
      };

      // Envia os dados para a API
      await api.post("/users", data);
      setName("");
      setEmail("");
      setPassword("");
      setErrors({});

      navigate("/login", { state: { successModal: true } });
    } catch (error) {
      // Verifica se o erro é devido a e-mail duplicado
      if (error.response && error.response.status === 400) {
        setServerError(
          "E-mail já cadastrado. Por favor, tente novamente com outro."
        );
      } else {
        console.error("Erro ao enviar para o back-end:", error);
        setServerError(
          "Erro ao tentar se cadastrar. Tente novamente mais tarde."
        );
      }
    } finally {
      setIsLoading(false);
    }
  }

  const handleErrorClose = () => {
    setServerError("");
  };

  return (
    <>
      <GradientBackgroundWrapper>
        <LogoContainer />
        <AuthenticationCard>
          <form onSubmit={handleSubmit}>
            <SignUpForm>
              <Title>Crie sua conta</Title>
              {currentStep === 1 && (
                <>
                  <InputContainer>
                    <GeneralInput
                      value={name}
                      type="text"
                      placeholder="Digite seu nome"
                      label="Nome"
                      error={errors.name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name)
                          setErrors((prev) => ({ ...prev, name: null }));
                      }}
                    />

                    {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
                  </InputContainer>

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
                    {errors.email && (
                      <ErrorMessage>{errors.email}</ErrorMessage>
                    )}
                  </InputContainer>
                  <EmailInfo>
                    *O código de verificação será enviado para o e-mail inserido
                  </EmailInfo>
                  <StepButtonContainer>
                    <PurpleButton
                      type="button"
                      margin="5px 0 0 0"
                      width="180px"
                      loading={isLoading}
                      onClick={handleNextStep}
                    >
                      Verificar e-mail
                    </PurpleButton>
                  </StepButtonContainer>
                </>
              )}
              {currentStep === 2 && (
                <>
                  <InputContainer>
                    <OTPInput
                      length={6}
                      value={verificationCode}
                      error={errors.verificationCode}
                      onChange={(code) => {
                        setVerificationCode(code);
                        if (errors.verificationCode) {
                          setErrors((prev) => ({
                            ...prev,
                            verificationCode: null,
                          }));
                        }
                      }}
                    />
                    {errors.verificationCode && (
                      <ErrorMessage>{errors.verificationCode}</ErrorMessage>
                    )}

                    {serverError && (
                      <GeneralErrorMessage onClose={handleErrorClose}>
                        {serverError}
                      </GeneralErrorMessage>
                    )}
                  </InputContainer>
                  <StepButtonContainer>
                    <PurpleButton
                      type="button"
                      margin="5px 0 0 0"
                      width="180px"
                      loading={isLoading}
                      onClick={handleNextStep}
                    >
                      Verificar código
                    </PurpleButton>
                  </StepButtonContainer>
                </>
              )}
              {currentStep === 3 && (
                <>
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

                  {serverError && (
                    <GeneralErrorMessage onClose={handleErrorClose}>
                      {serverError}
                    </GeneralErrorMessage>
                  )}

                  <PurpleButton
                    type="submit"
                    margin="5px 0 0 0"
                    loading={isLoading}
                  >
                    Cadastrar-se
                  </PurpleButton>
                </>
              )}
              <SignUpLink>
                Já possui uma conta? <Link to="/login">Faça Login</Link>
              </SignUpLink>
            </SignUpForm>
          </form>
        </AuthenticationCard>
      </GradientBackgroundWrapper>
    </>
  );
}
