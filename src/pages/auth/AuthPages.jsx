import { useState } from 'react';
import { Alert, Box, Button, Checkbox, CircularProgress, Container, FormControlLabel, IconButton, Link as MuiLink, Stack, TextField, Typography } from '@mui/material';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Brand from '../../layout/Brand';
import { useAuth } from '../../context/AuthContext';

export function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: '', password: '', remember: true });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  if (user) return <Navigate to={user.role === 'admin' ? '/admin' : '/student'} replace />;
  const submit = (e) => {
    e.preventDefault();
    if (!values.email || !values.password) return setError('Enter both your email and password.');
    setLoading(true); setError('');
    setTimeout(() => {
      const result = login(values.email, values.password, values.remember);
      setLoading(false);
      if (!result.ok) setError(result.message);
      else navigate(result.user.role === 'admin' ? '/admin' : '/student');
    }, 450);
  };
  return <AuthShell title="Welcome back" subtitle="Sign in to continue to UniNest."><Box component="form" onSubmit={submit}><Stack spacing={2}><TextField label="Email address" type="email" value={values.email} onChange={(e) => setValues({...values,email:e.target.value})} /><Stack direction="row"><TextField fullWidth label="Password" type={show ? 'text' : 'password'} value={values.password} onChange={(e) => setValues({...values,password:e.target.value})} /><IconButton onClick={() => setShow(!show)} aria-label="Toggle password visibility">{show?<VisibilityOffRoundedIcon/>:<VisibilityRoundedIcon/>}</IconButton></Stack>  <Stack direction="row" sx={{justifyContent:'space-between',alignItems:'center'}}><FormControlLabel control={<Checkbox checked={values.remember} onChange={(e)=>setValues({...values,remember:e.target.checked})}/>} label="Remember me" /><MuiLink component="button" type="button" variant="body2" underline="hover" onClick={() => setError('Demo reset link: use one of the accounts listed below.')}>Forgot password?</MuiLink></Stack>{error && <Alert severity="error">{error}</Alert>}<Button type="submit" variant="contained" size="large" disabled={loading}>{loading ? <CircularProgress size={24} color="inherit"/> : 'Sign in'}</Button>  <Typography variant="body2" sx={{textAlign:'center'}}>New to UniNest? <MuiLink component={Link} to="/register">Create an account</MuiLink></Typography><Alert severity="info" variant="outlined"><strong>Demo accounts</strong><br/>Admin: admin@uninest.com / Admin123!<br/>Student: student@uninest.com / Student123!</Alert></Stack></Box></AuthShell>;
}

export function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: '', email: '', password: '', confirm: '', terms: false });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  if (user) return <Navigate to={user.role === 'admin' ? '/admin' : '/student'} replace />;
  const submit = (e) => {
    e.preventDefault();
    if (values.name.trim().length < 2) return setError('Tell us your full name.');
    if (!/\S+@\S+\.\S+/.test(values.email)) return setError('Enter a valid email address.');
    if (values.password.length < 8) return setError('Use at least 8 characters for your password.');
    if (values.password !== values.confirm) return setError('Your passwords do not match.');
    if (!values.terms) return setError('Please accept the terms to continue.');
    setLoading(true); setError('');
    setTimeout(() => {
      const result = register(values);
      setLoading(false);
      if (!result.ok) setError(result.message);
      else navigate('/student');
    }, 450);
  };
  return <AuthShell title="Create your account" subtitle="Join UniNest and make campus life feel simpler."><Box component="form" onSubmit={submit}><Stack spacing={2}><TextField label="Full name" value={values.name} onChange={(e)=>setValues({...values,name:e.target.value})}/><TextField label="Email address" type="email" value={values.email} onChange={(e)=>setValues({...values,email:e.target.value})}/><Stack direction="row"><TextField fullWidth label="Password" type={show?'text':'password'} value={values.password} onChange={(e)=>setValues({...values,password:e.target.value})}/><IconButton onClick={()=>setShow(!show)}>{show?<VisibilityOffRoundedIcon/>:<VisibilityRoundedIcon/>}</IconButton></Stack><TextField label="Confirm password" type={show?'text':'password'} value={values.confirm} onChange={(e)=>setValues({...values,confirm:e.target.value})}/><FormControlLabel control={<Checkbox checked={values.terms} onChange={(e)=>setValues({...values,terms:e.target.checked})}/>} label="I agree to the UniNest terms and privacy policy"/>{error&&<Alert severity="error">{error}</Alert>}<Button type="submit" variant="contained" size="large" disabled={loading}>{loading?<CircularProgress size={24} color="inherit"/>:'Create account'}</Button>  <Typography variant="body2" sx={{textAlign:'center'}}>Already have an account? <MuiLink component={Link} to="/login">Sign in</MuiLink></Typography></Stack></Box></AuthShell>;
}

function AuthShell({ title, subtitle, children }) {
  return <Box sx={{ minHeight:'100vh', bgcolor:'background.default', display:'grid', gridTemplateColumns:{xs:'1fr',md:'1fr 1fr'} }}><Box sx={{ display:{xs:'none',md:'flex'}, flexDirection:'column', justifyContent:'space-between', p:5, bgcolor:'#10182B', color:'white', backgroundImage:'radial-gradient(circle at 20% 20%,rgba(108,99,255,.32),transparent 30%)' }}><Brand/><Box><Typography variant="h2" sx={{ maxWidth:560 }}>A better way to belong on campus.</Typography><Typography sx={{ color:'#AAB5CA', mt:2, maxWidth:500 }}>Everything you need for a connected, supported university experience.</Typography></Box><Typography variant="caption" color="#7D8AA4">UniNest Education Technology</Typography></Box><Container maxWidth="xs" sx={{ display:'flex', flexDirection:'column', justifyContent:'center', py:5 }}><Brand compact={false}/><Typography variant="h4" mt={5} mb={1}>{title}</Typography><Typography color="text.secondary" mb={4}>{subtitle}</Typography>{children}</Container></Box>;
}
