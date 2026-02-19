# Trusted AI Experts Registry – Database schema (for Prisma)

This schema supports the **Trusted AI Experts Registry** (application, verification, directory). Product and business model: [TRUSTED_AI_EXPERTS_REGISTRY.md](./TRUSTED_AI_EXPERTS_REGISTRY.md).

When connecting a real backend, use the schema below. Current app uses in-memory mock in `src/lib/guild/mock-data.ts`.

```prisma
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String
  linkedinUrl   String?
  githubUrl     String?
  bio           String?
  expertiseTags String[]  @default([])
  safetyStatement String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  applications  Application[]
  directoryEntry DirectoryEntry?
}

model Application {
  id            String           @id @default(cuid())
  userId        String
  user          User             @relation(fields: [userId], references: [id])
  name          String
  email         String
  linkedinUrl   String
  githubUrl     String
  bio           String
  projectLinks  Json
  ethicsAgreed  Boolean
  status        String
  adminNotes    String?
  reviewedAt    DateTime?
  createdAt     DateTime         @default(now())
  updatedAt     DateTime         @updatedAt
  directoryEntry DirectoryEntry?
}

model DirectoryEntry {
  id                String   @id @default(cuid())
  userId            String   @unique
  user              User     @relation(fields: [userId], references: [id])
  applicationId     String   @unique
  application       Application @relation(fields: [applicationId], references: [id])
  name              String
  bioSnippet        String
  expertiseTags     String[] @default([])
  linkedinUrl       String?
  githubUrl         String?
  availableForQuotes Boolean @default(true)
  verifiedAt        DateTime @default(now())
}
```
