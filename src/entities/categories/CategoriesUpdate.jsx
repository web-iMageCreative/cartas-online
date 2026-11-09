import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CategoriesForm from "./CategoriesForm";
import CategoriesService from "./CategoriesService";
import { NotificationService } from "../../shared/NotificationService";

export default function CategoriesUpdate() {
  const { business_slug, menu_slug, category_id } = useParams();
  const [initialValues, setInitialValues] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategory = async () => {
      setLoading(true);

      await CategoriesService.getCategoryById(category_id, menu_slug, business_slug)
        .then((data) => setInitialValues(data))
        .catch((error) => {
          NotificationService.error(
            error.message,
            { title: "Error cargando categoria" }
          )
          navigate('/negocios');
        })
        .finally(() => setLoading(false));
    }

    if (business_slug && menu_slug && category_id) {
      fetchCategory();
    }
  }, [category_id]);

  const handleSubmit = async (values) => {
    setLoading(true);

    await CategoriesService.updateCategory(values)
      .then((data) => {
        NotificationService.success(data, { title: "Categoría editada" });
        navigate(`/${business_slug}/${menu_slug}/categorias`);
      })
      .catch ((error) => {
        NotificationService.error(
          error.message || "Error al editar categoría",
          { title: "Error al editar" }
        );
      })
      .finally (() => setLoading(false));
  };

  const handleCancel = () => {
    NotificationService.info(
      "Ha cancelado la edición de la categoría",
      { title: "Operación cancelada" }
    );
    navigate(`/${business_slug}/${menu_slug}/categorias`);
  };

  return (
    <>
      {initialValues && (
        <CategoriesForm
          initialValues={initialValues}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={loading}
          mode="update"
        />
      )}
    </>
  );
}