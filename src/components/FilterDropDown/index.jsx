import { useState, useEffect, useRef } from "react";
import ArrowDownIcon from "../../assets/arrow-down-icon-white.svg";
import {
  DropdownContainer,
  DropdownWrapper,
  Label,
  DropdownHeader,
  DropdownList,
  DropdownItem,
  Icon,
} from "./styled";

export default function FilterDropDown({ onSelect }) {
  const options = ["Número de vagas", "Docente responsável", "Carga horária", "Área de atuação", "Tema", "Público-alvo"];
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(options[0]);
  const dropdownRef = useRef(null);

  const handleSelect = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
    onSelect(option);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <DropdownContainer ref={dropdownRef}>
      <DropdownWrapper>
        <Label>Filtrar por:</Label>
        <DropdownHeader onClick={() => setIsOpen(!isOpen)}>
          <span>{selectedOption}</span>
          <Icon src={ArrowDownIcon} isOpen={isOpen} />
        </DropdownHeader>
      </DropdownWrapper>
      {isOpen && (
        <DropdownList>
          {options.map((option, index) => (
            <DropdownItem key={index} onClick={() => handleSelect(option)}>
              {option}
            </DropdownItem>
          ))}
        </DropdownList>
      )}
    </DropdownContainer>
  );
}
