import React from "react";
import { Link } from "react-router";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { ThemeToggle } from "../components/ThemeToggle";
import { Button, Badge, Card } from "../ui";

export const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto">
      <header className="mb-8 flex items-center justify-between">
        <Link to="/">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4" />
            <span>На головну</span>
          </Button>
        </Link>
        <ThemeToggle />
      </header>

      <Card padding="lg" radius="xl" className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-lg bg-primary-soft flex items-center justify-center text-primary-text">
          <AlertCircle className="w-8 h-8" />
        </div>

        <Badge variant="primary" size="md">
          Помилка 404
        </Badge>

        <h1 className="text-3xl font-extrabold text-text-primary mt-3">
          Сторінку або трек не знайдено
        </h1>

        <p className="text-sm text-text-muted mt-2 max-w-md mx-auto leading-relaxed">
          За вказаною адресою нічого немає, ID треку не існує або посилання
          застаріло.
        </p>

        <div className="mt-6">
          <Link to="/">
            <Button variant="primary" size="md">
              <ArrowLeft className="w-4 h-4" />
              <span>Повернутися до музичного дашборду</span>
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default NotFoundPage;
