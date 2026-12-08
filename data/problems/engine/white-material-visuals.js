// Copied from Pool-Tonic-Visible-Pool-Problems. Do not edit. Run npm run sync:problems.
// One shared mapping for every occurrence of the white-material question.
const picture=file=>({src:`./white-material/${file}.webp`,visual:true,width:960,height:640});
export const whiteMaterialPhotos={
 attached:picture('attached-crust'),loose:picture('loose-dust'),product:picture('product-grains'),newFinish:picture('new-finish-dust'),damage:picture('peeling-finish'),
};
export const whiteMaterialImageNote={en:'Illustrated examples. Choose only what you have already observed. Use the pool records to confirm a new finish; a picture alone cannot identify the cause.','es-ES':'Ejemplos ilustrados. Elige solo lo que ya has observado. Consulta los documentos para confirmar un acabado nuevo; una imagen no identifica por sí sola la causa.'};
