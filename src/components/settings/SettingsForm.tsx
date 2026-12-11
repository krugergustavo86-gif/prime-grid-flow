import { useState } from "react";
import { AppConfig } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface SettingsFormProps {
  config: AppConfig;
  onConfigChange: (config: AppConfig) => void;
  onClear: () => void;
}

export function SettingsForm({ config, onConfigChange, onClear }: SettingsFormProps) {
  const [socios, setSocios] = useState(String(config.numSocios));

  const handleSociosBlur = () => {
    const value = parseInt(socios) || 4;
    onConfigChange({ ...config, numSocios: value });
    toast.success("Número de sócios atualizado");
  };

  return (
    <div className="max-w-lg space-y-8 animate-fade-in">
      <div className="bg-card rounded-lg border p-6 space-y-4">
        <h3 className="font-semibold text-foreground">Módulo de Caixa</h3>
        <div>
          <Label>Saldo-base histórico (R$)</Label>
          <Input aria-label="Saldo-base histórico" className="mt-1 tabular-nums" value={config.saldoAnterior.toFixed(2).replace(".", ",")} readOnly />
        </div>
      </div>

      <div className="bg-card rounded-lg border p-6 space-y-4">
        <h3 className="font-semibold text-foreground">Módulo Patrimonial</h3>
        <div>
          <Label>Número de sócios</Label>
          <Input className="mt-1" type="number" value={socios} onChange={(e) => setSocios(e.target.value)} onBlur={handleSociosBlur} />
        </div>
      </div>

      <div className="bg-card rounded-lg border p-6 space-y-4">
        <h3 className="font-semibold text-foreground">Dados</h3>
        <div className="flex flex-col gap-3">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">
                <Trash2 className="h-4 w-4 mr-2" /> Limpar todos os dados
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Limpar todos os dados?</AlertDialogTitle>
                <AlertDialogDescription>Esta ação irá excluir todos os lançamentos e dados patrimoniais, restaurando ao padrão. Esta ação não pode ser desfeita.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={onClear}>Confirmar</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
}
