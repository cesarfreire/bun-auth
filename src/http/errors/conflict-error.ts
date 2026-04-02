export class ConflictError extends Error {
  status = 409;

  constructor(public override message: string) {
    super(message);
  }
}
