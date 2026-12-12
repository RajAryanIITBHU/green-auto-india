import { z } from 'zod';
export const manifestSchema=z.object({schemaVersion:z.literal('1.0.0'),releaseId:z.string().regex(/^[a-z0-9-]+$/),basePath:z.string().regex(/^\/data\/releases\/[a-z0-9-]+\/$/),status:z.enum(['starter','published']),files:z.record(z.string(),z.object({sha256:z.string().regex(/^[a-f0-9]{64}$/),count:z.number().int().nonnegative()}))});
export const researchRecordSchema=z.object({id:z.string().min(1),revisionId:z.string().min(1),name:z.string(),workstream:z.string(),category:z.string(),value:z.number().finite().nullable(),unit:z.string(),indicator:z.string(),sourceId:z.string().nullable(),referencePeriod:z.string().nullable(),admission:z.enum(['candidate','reference-only','blocked']),sourceLocator:z.string().nullable()}).passthrough();
export type ReleaseManifest=z.infer<typeof manifestSchema>;
export type ResearchRecord=z.infer<typeof researchRecordSchema>;
