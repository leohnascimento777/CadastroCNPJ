import { useState } from 'react';
import CnpjField from '../components/CnpjField';
import InputField from '../components/InputField';
import SociosList from '../components/SociosList';
import { useCnpj } from '../hooks/useCnpj';
import { salvarEmpresa } from '../services/api';
import './OnboardingPage.css';

const INITIAL_FORM = {
  cnpj: '',
  razao_social: '',
  nome_fantasia: '',
  endereco: '',
  email: '',
  telefone: '',
  situacao: '',
  cnae_principal: null,
  cnaes_secundarios: [],
  socios: [],
};

function BrandPanel() {
  return (
    <aside className="brand-panel">
      <div className="brand-logo">
        <div className="brand-logo__icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        </div>
        <span className="brand-logo__name">B2E Group</span>
      </div>

      <div className="brand-body">
        <h2 className="brand-title">
          Bem-vindo ao<br />onboarding digital
        </h2>
        <p className="brand-desc">
          Cadastre sua empresa de forma rápida e segura. O processo leva menos de 5 minutos.
        </p>

        <div className="brand-steps">
          <div className="brand-step">
            <span className="brand-step__num">1</span>
            <span className="brand-step__text">Informe o CNPJ e confirme os dados da empresa</span>
          </div>
          <div className="brand-step">
            <span className="brand-step__num">2</span>
            <span className="brand-step__text">Preencha as informações de contato</span>
          </div>
          <div className="brand-step">
            <span className="brand-step__num">3</span>
            <span className="brand-step__text">Conclua o cadastro e aguarde a análise</span>
          </div>
        </div>
      </div>

      <p className="brand-footer">© {new Date().getFullYear()} B2E Group. Todos os direitos reservados.</p>
    </aside>
  );
}

export default function OnboardingPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const { loading: cnpjLoading, error: cnpjError, cnaeInvalido, motivoInelegibilidade, handleCnpjChange } = useCnpj(setForm);

  function setField(field) {
    return (value) => setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleCnpj(value) {
    setField('cnpj')(value);
    handleCnpjChange(value);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitError('');

    const cnpjDigits = form.cnpj.replace(/\D/g, '');
    if (cnpjDigits.length !== 14) {
      setSubmitError('Informe um CNPJ válido com 14 dígitos.');
      return;
    }
    if (!form.razao_social.trim()) {
      setSubmitError('Razão social é obrigatória.');
      return;
    }

    setSubmitting(true);
    try {
      await salvarEmpresa({ ...form, cnpj: cnpjDigits });
      setSuccess(true);
    } catch (err) {
      const errors = err.response?.data?.errors;
      if (errors?.length) {
        setSubmitError(errors.map((e) => e.msg).join(' '));
      } else {
        setSubmitError(err.response?.data?.error || 'Erro ao salvar empresa. Tente novamente.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setForm(INITIAL_FORM);
    setSuccess(false);
    setSubmitError('');
  }

  const botaoBloqueado = submitting || cnpjLoading || cnaeInvalido;

  if (success) {
    return (
      <div className="page">
        <BrandPanel />
        <div className="form-panel">
          <div className="card">
            <div className="success-icon">
              <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#2e7d32" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12l3 3 5-5" />
              </svg>
            </div>
            <h2 className="success-title">Cadastro concluído!</h2>
            <p className="success-desc">
              <strong>{form.razao_social}</strong> foi registrada com sucesso. Nossa equipe entrará em contato em breve.
            </p>
            <button className="btn-primary" onClick={handleReset}>
              Cadastrar outra empresa
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <BrandPanel />

      <div className="form-panel">
        <div className="card">
          <div className="card-header">
            <h1 className="card-title">Cadastro de Empresa</h1>
            <p className="card-subtitle">Preencha os dados abaixo para iniciar seu cadastro</p>
          </div>

          <div className="progress-bar">
            <div className="progress-fill" />
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="section">
              <p className="section-label">Identificação</p>

              <CnpjField
                value={form.cnpj}
                onChange={handleCnpj}
                loading={cnpjLoading}
                error={cnpjError}
              />

              <InputField
                id="razao_social"
                label="Razão Social"
                value={form.razao_social}
                onChange={setField('razao_social')}
                placeholder="Nome jurídico da empresa"
                required
                disabled={cnpjLoading}
              />

              <InputField
                id="nome_fantasia"
                label="Nome Fantasia"
                value={form.nome_fantasia}
                onChange={setField('nome_fantasia')}
                placeholder="Como a empresa é conhecida"
                disabled={cnpjLoading}
                badge={form.situacao || undefined}
              />
            </div>

            <div className="section">
              <p className="section-label">Localização</p>
              <InputField
                id="endereco"
                label="Endereço"
                value={form.endereco}
                onChange={setField('endereco')}
                placeholder="Endereço completo"
                disabled={cnpjLoading}
              />
            </div>

            {form.socios.length > 0 && (
              <div className="section">
                <p className="section-label">
                  Quadro Societário
                  <span className="socios-count">{form.socios.length}</span>
                </p>
                <SociosList socios={form.socios} />
              </div>
            )}

            <div className="section">
              <p className="section-label">Contato</p>
              <div className="row-2">
                <InputField
                  id="email"
                  label="E-mail"
                  type="email"
                  value={form.email}
                  onChange={setField('email')}
                  placeholder="contato@empresa.com.br"
                />
                <InputField
                  id="telefone"
                  label="Telefone"
                  type="tel"
                  value={form.telefone}
                  onChange={setField('telefone')}
                  placeholder="(11) 99999-9999"
                />
              </div>
            </div>

            {cnaeInvalido && (
              <div className="alert-inelegivel">
                <div className="alert-inelegivel__icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <div>
                  <p className="alert-inelegivel__titulo">Empresa não elegível</p>
                  <p className="alert-inelegivel__desc">{motivoInelegibilidade}</p>
                </div>
              </div>
            )}

            {submitError && (
              <div className="alert-error">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {submitError}
              </div>
            )}

            <button
              type="submit"
              className="btn-primary"
              disabled={botaoBloqueado}
              title={cnaeInvalido ? motivoInelegibilidade : undefined}
            >
              {submitting ? (
                <>
                  <span className="btn-spinner" />
                  Salvando...
                </>
              ) : cnaeInvalido ? (
                'Empresa não elegível'
              ) : (
                <>
                  Continuar
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
