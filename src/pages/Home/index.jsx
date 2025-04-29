import InfoModal from "../../components/Modals/InfoModal";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Home() {
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.successModal) {
      setShowModal(true);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, navigate]);

  const handleCloseModal = () => setShowModal(false);

  return (
    <>
      {showModal && (
        <InfoModal
          title="Login realizado com sucesso!"
          text="Agora você pode acessar sua conta normalmente."
          closeModal={handleCloseModal}
          duration={1500}
        />
      )}
    </>
  );
}
