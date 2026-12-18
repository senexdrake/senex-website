import crypto from "crypto";
import type {ImageAuthor} from "#lib/model/types.d.ts";
import {defaultImageType} from "#lib/vite/asset-handling/config.ts";
import type {ImageRaw} from "#lib/vite/asset-handling/types.d.ts";
import {chalk} from "#lib/util.ts";

export {clearPath, addTrailingSlash, chalk, formatBytes, pathExists} from "#lib/util.ts";

export function timeout(duration: number): Promise<void> {
    return new Promise(resolve => setTimeout(() => resolve(), duration))
}

export function fileNameHash() : string {
    return crypto.randomBytes(16).toString('hex')
}

export function replaceExtension(subject: string, newExtension: string) {
    return subject.substring(0, subject.lastIndexOf('.') + 1) + newExtension
}

export function checkAuthor(author: string, authors: Map<string, ImageAuthor>) {
    if (!authors.has(author.toLowerCase())) throw new Error(`Encountered unknown author ${author}`)
}

export function fileNameFromImage(rawImage: ImageRaw) : string {
    let name = rawImage.src
    if (!name) {
        name = ''
        if (!rawImage.ignoreAuthorName) name += `${rawImage.author.toLowerCase()}-`
        const fileType = rawImage.format ?? defaultImageType
        name += `${rawImage.name}.${fileType}`
    }
    return name
}

export function formattedDuration(start: number, end: number = Date.now()): string {
    return formatTime(end - start)
}

export function formatTime(time: number): string {
    return (time / 1000).toString() + "s"
}

export const timeLog = chalk.green
export const fileSizeLog = chalk.yellow