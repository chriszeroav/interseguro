import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { EXAMPLES } from "@/constants/matrix";
import {
  matrixSchema,
  type MatrixInput,
  type MatrixFormValues,
} from "@/schemas/matrix";
import type { Matrix } from "@/types/api";

interface MatrixInputCardProps {
  running: boolean;
  onRun: (matrix: Matrix) => void;
}

export const MatrixInputCard = ({ running, onRun }: MatrixInputCardProps) => {
  const form = useForm<MatrixInput, unknown, MatrixFormValues>({
    resolver: zodResolver(matrixSchema),
    mode: "onTouched",
    defaultValues: { matrix: JSON.stringify(EXAMPLES[0].matrix) },
  });

  const onSubmit = (values: MatrixFormValues) => onRun(values.matrix);

  const handleExampleClick = (matrix: Matrix) =>
    form.setValue("matrix", JSON.stringify(matrix), {
      shouldValidate: true,
      shouldDirty: true,
    });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Matriz de entrada</CardTitle>
        <CardDescription>
          Pega una matriz rectangular de números en formato JSON.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
          className="space-y-4"
        >
          <Controller
            name="matrix"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Matriz</FieldLabel>
                <Textarea
                  {...field}
                  id={field.name}
                  rows={7}
                  placeholder="[[1, 2], [3, 4], [5, 6]]"
                  aria-invalid={fieldState.invalid}
                  className="font-mono text-xs"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs text-muted-foreground">
              Ejemplos:
            </span>
            {EXAMPLES.map(({ label, matrix }) => (
              <Button
                key={label}
                type="button"
                variant="outline"
                size="xs"
                disabled={running}
                onClick={() => handleExampleClick(matrix)}
              >
                {label}
              </Button>
            ))}
          </div>
          <Button type="submit" size="lg" className="w-full" disabled={running}>
            {running ? "Procesando…" : "Calcular"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
