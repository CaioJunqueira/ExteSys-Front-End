import { useState, useEffect } from "react";
import api from "../services/axios";

const filterFunctions = {
  "Número de vagas": (a, b) => b.available_vacancies - a.available_vacancies,
  "Docente responsável": (a, b) =>
    a.responsible_teacher.localeCompare(b.responsible_teacher),
  "Carga horária": (a, b) => b.workload - a.workload,
  "Área de atuação": (a, b) =>
    a.project_area.localeCompare(b.project_area),
  "Tema": (a, b) => a.project_theme.localeCompare(b.project_theme),
  "Público-alvo": (a, b) => a.target_audience.localeCompare(b.target_audience),
};

export default function useFilteredProjects(status) {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [filterOption, setFilterOption] = useState("Número de vagas");

  const fetchProjects = async () => {
    try {
      const response = await api.get(`/projects?status=${status}`);
      setProjects(response.data);
      setFilteredProjects(response.data);
    } catch (error) {
      console.error("Erro ao buscar projetos:", error);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [status]);

  useEffect(() => {
    const sortFn = filterFunctions[filterOption];
    if (sortFn) {
      const sorted = [...projects].sort(sortFn);
      setFilteredProjects(sorted);
    }
  }, [filterOption, projects]);

  const handleFilterChange = (option) => {
    setFilterOption(option);
  };

  return {
    filteredProjects,
    filterOption,
    handleFilterChange,
    reloadProjects: fetchProjects, // ✅ adiciona aqui
  };
}
