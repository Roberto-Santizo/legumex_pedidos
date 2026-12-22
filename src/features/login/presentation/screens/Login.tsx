import { authRepositoryProvider, ContainerYardBackground } from '@/features/login/presentation/presentation';
import { login, type LoginForm } from '@/features/login/login';
import { TextFormField, PasswordFormField, CustomFilledButton } from "@/features/shared/shared";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useNotification } from '@/features/shared/shared';
import type { AppDispatch } from "@/config/config";
import logo from '@/assets/imgs/logo.png';

export function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const { error } = useNotification();

  const { mutate, isPending } = useMutation({
    mutationFn: (payload: LoginForm) => authRepositoryProvider.login(payload),
    onSuccess: (user) => {
      dispatch(login(user));
    },
    onError: (err) => {
      error(err.message);
    }
  });

  const {
    handleSubmit,
    register,
    formState: { errors }
  } = useForm<LoginForm>();

  const onSubmit = async (payload: LoginForm) => mutate(payload);

  return (
    <div className="relative isolate min-h-dvh flex items-center justify-center overflow-hidden p-4 sm:p-6">
      <ContainerYardBackground />

      <form
        className="relative w-full max-w-md flex flex-col gap-2 rounded-2xl bg-white px-6 py-8 sm:px-10 shadow-2xl shadow-brand-950/50"
        onSubmit={handleSubmit(onSubmit)}
      >
        <img src={logo} alt="Agroindustria Legumex" className="w-44 self-center" />

        <div className="mt-5 mb-4 space-y-1 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-brand-900">Iniciar sesión</h1>
          <p className="text-sm text-neutral-500">Pedidos y logística de contenedores</p>
        </div>

        <TextFormField<LoginForm>
          name="email"
          label="Correo electrónico"
          placeholder="Ingrese su correo electrónico"
          type="text"
          errorMessage={errors.email?.message}
          register={register}
          validation={{ required: 'El correo electrónico es requerido' }}
        />

        <PasswordFormField<LoginForm>
          name="password"
          label="Contraseña"
          placeholder="Ingrese su contraseña"
          errorMessage={errors.password?.message}
          register={register}
          validation={{ required: 'La contraseña es requerida' }}
        />

        <CustomFilledButton
          label="Iniciar sesión"
          type="submit"
          variant="brand"
          disabled={isPending}
          fullWitdh
          className="h-10! mt-1"
        />
      </form>
    </div>
  )
}
