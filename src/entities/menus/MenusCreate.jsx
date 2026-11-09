import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MenusForm from "./MenusForm";
import MenusServices from "./MenusService";
import { AuthService } from "../users/AuthService";
import { NotificationService } from "../../shared/NotificationService";
import BusinessesServices from "../businesses/BusinessesService";

export default function MenusCreate() {
  const { business_slug } = useParams();
  const [loading, setLoading] = useState(false);
  const [ownerChecked, setOwnerChecked] = useState(false)
  const navigate = useNavigate();

  useEffect(() => {
    const check = async () => {
      setLoading(true);

      await BusinessesServices.checkOwner(business_slug)
        .then(() => { setOwnerChecked(true) })
        .catch(() => { 
          setOwnerChecked(false);
          NotificationService.error('No tiene permiso para crear menús en este negocio', {title: "No autorizado."});
          navigate(`/negocios/`);
        })
        .finally(() => {setLoading(false)});
    }

    check();
  }, []);

  const handleSubmit = async (values) => {
    setLoading(true);

    const currentUser = AuthService.getCurrentUser();

    if (!currentUser || !currentUser.id) {
      console.error("No hay usuario autenticado o no trae id");
      return;
    }

    const payload = {
      ...values,
      business_slug,
      user_id: Number(currentUser.id),
    };

    await MenusServices.createMenu(payload)
      .then((data) => {
        NotificationService.success(data, {title: "Menú creado:"});
        navigate(`/${business_slug}/`);
      })
      .catch((error) => NotificationService.error(error.message, {title: "Error al crear menú"}))
      .finally(() => setLoading(false));
  };

  const handleCancel = () => {
    navigate(`/${business_slug}/`);
  };

  if (! ownerChecked) {
    return('Sin permiso');
  }

  return (
    <MenusForm
      onSubmit={handleSubmit}
      onCancel={handleCancel}
      isLoading={loading}
    />
  );
}