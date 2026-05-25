import {Injectable} from '@angular/core';
import {Observable, Subject} from 'rxjs';
import {filter} from 'rxjs/operators';

export type EntityType =
    | 'service' | 'route' | 'upstream' | 'vault' | 'consumer'
    | 'sni' | 'cert' | 'cacert' | 'target' | 'plugin'
    | 'acl' | 'basic' | 'key' | 'jwt' | 'oauth2'
    | 'rsu';

export type EntityOp = 'create' | 'update' | 'delete';

export interface EntityChangeEvent {
    type: EntityType;
    op: EntityOp;
    id?: string;
}

@Injectable({
    providedIn: 'root'
})
export class EntityChangeService {
    private subject = new Subject<EntityChangeEvent>();
    changes$: Observable<EntityChangeEvent> = this.subject.asObservable();

    emit(event: EntityChangeEvent): void {
        this.subject.next(event);
    }

    onTypes(...types: EntityType[]): Observable<EntityChangeEvent> {
        return this.changes$.pipe(filter(e => types.includes(e.type)));
    }
}
