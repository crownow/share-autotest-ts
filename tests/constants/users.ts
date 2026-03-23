const suffix = String(Date.now());

class NewUser {
  readonly username: string;
  readonly password: string;

  constructor(_u: string, _p: string) {
    this.username = `secret_credentionals+${suffix}@secret_credentionals.local`;
    this.password = `secret_credentionals+${suffix}`;
  }

  getUsername(): string {
    return this.username;
  }

  getPassword(): string {
    return this.password;
  }
}

export default NewUser;
