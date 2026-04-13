import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import usePageFadeIn from '../../hooks/usePageFadeIn';
import { cn } from '../../utils/cn';
import { useToast } from '../../components/ui/ToastProvider';
import { API } from '../../config/api';

export function LoginPage() {
  // Demo credentials: admin@prestige.com / demo1234
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const isVisible = usePageFadeIn();
  const { showToast } = useToast();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(API.auth.login, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Login failed');
        return;
      }

      localStorage.setItem('adminToken', data.token);
      localStorage.setItem('adminUser', JSON.stringify(data.admin));
      navigate('/admin/dashboard');
    } catch (err) {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cn('page-fade flex min-h-screen items-center justify-center bg-dark px-6 text-textPrimary', isVisible && 'page-fade--visible')}>
      <Card className="w-full max-w-md space-y-8 p-10">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center bg-primary text-textInverse">
            PR
          </div>
          <h1 className="text-2xl font-bold text-primary">Prestige Realty</h1>
          <p className="text-xs font-semibold uppercase tracking-[0.05em] text-textSecondary">Agent Portal</p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <Input label="Email" onChange={(event) => setEmail(event.target.value)} placeholder="agent@prestigerealty.com" type="email" value={email} />
          <Input
            endAdornment={
              <Button
                caps={false}
                onClick={() => setShowPassword((current) => !current)}
                size="sm"
                variant="ghost"
              >
                {showPassword ? 'Hide' : 'Show'}
              </Button>
            }
            label="Password"
            placeholder="••••••••"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Button fullWidth loading={loading} type="submit">
            Log In to Dashboard
          </Button>
          {error ? <div className="text-sm font-semibold text-red-500">{error}</div> : null}
        </form>
        <div className="space-y-2 text-center text-xs text-textSecondary">
          <Button caps={false} onClick={() => showToast('Password reset coming soon')} size="sm" variant="ghost">
            Forgot password?
          </Button>
          <p>Access is strictly limited to authorized agency personnel.</p>
          <p className="text-primary">Contact support for invitation issues.</p>
        </div>
      </Card>
    </div>
  );
}

export default LoginPage;
