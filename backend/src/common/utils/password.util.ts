import * as argon2 from "argon2";

const ARGON_OPTIONS: argon2.HashOptions = {
    type: argon2.argon2id,
    memoryCost: 65536,
    timeCost: 3,
    parallelism: 1,
}

export async function hashPassword(plainPassword: string): Promise<string> {
    return await argon2.hash(plainPassword, ARGON_OPTIONS);
};

export async function verifyPassword(hash: string, plainPassword: string): Promise<boolean> {
    return await argon2.verify(hash, plainPassword);
}

export function isRehashNeeded(hash: string): boolean {
    return argon2.needsRehash(hash);
}