import { execSync } from 'child_process';

const token = process.argv[2] || process.env.GITHUB_TOKEN;

if (!token) {
  console.error('Usage: node scripts/git-push.mjs <GITHUB_TOKEN>');
  process.exit(1);
}

try {
  console.log('Configuring git user...');
  execSync('git config user.name "krish-jr"', { stdio: 'inherit' });
  execSync('git config user.email "krish-jr@users.noreply.github.com"', { stdio: 'inherit' });

  console.log('Adding files...');
  execSync('git add .', { stdio: 'inherit' });

  console.log('Amending commit...');
  execSync('git commit --amend --no-edit', { stdio: 'inherit' });

  console.log('Setting remote origin...');
  try {
    execSync('git remote remove origin', { stdio: 'ignore' });
  } catch (e) {}

  const remoteUrl = `https://${token}@github.com/krish-jr/elevane-perfumes.git`;
  execSync(`git remote add origin "${remoteUrl}"`, { stdio: 'ignore' });

  console.log('Pushing to GitHub repo krish-jr/elevane-perfumes...');
  execSync('git push -u origin main --force', { stdio: 'inherit' });

  console.log('Successfully committed and pushed to https://github.com/krish-jr/elevane-perfumes !');
} catch (error) {
  console.error('Git error:', error.message);
  process.exit(1);
}
