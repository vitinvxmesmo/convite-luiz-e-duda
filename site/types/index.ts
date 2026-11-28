export type Gift={id:string;name:string;description:string;imageUrl:string;price:number;stock:number;purchasedQuantity:number;active:boolean;featured:boolean};
export type CartItem=Gift&{quantity:number};
export type RsvpGroup={id:string;primaryAttendeeId:string;attendeeIds:string[];attending:boolean;notes?:string;totalPeople:number;source:"invitation"|"admin";createdAt:Date;updatedAt:Date};
export type Attendee={id:string;groupId:string;role:"primary"|"companion";name:string;normalizedName:string;phone:string;normalizedPhone:string;attending:boolean;duplicateNameOverride?:boolean;duplicateNameOverrideBy?:string;duplicateNameOverrideAt?:Date;createdAt:Date;updatedAt:Date};
export type IdentityKey={id:string;type:"phone"|"name";normalizedValue:string;attendeeId:string;groupId:string;createdAt:Date};
export type AuditLog={id:string;action:string;entityType:"rsvpGroup"|"attendee"|"gift"|"order"|"export";entityId?:string;adminUid:string;metadata?:Record<string,unknown>;createdAt:Date};
