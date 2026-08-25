/// <reference path="../pb_data/types.d.ts" />

// Some early local databases were created with only the mapLocation field.
// Add each missing field rather than recreating the collection, so existing
// queue records remain intact.
migrate((app) => {
  const collection = app.findCollectionByNameOrId("queues");
  const addIfMissing = (field) => {
    if (!collection.fields.getByName(field.name)) {
      collection.fields.add(field);
    }
  };

  addIfMissing(new TextField({ name: "firstName", required: true, max: 120 }));
  addIfMissing(new TextField({ name: "lastName", required: true, max: 120 }));
  addIfMissing(new TextField({ name: "phone", required: true, max: 40 }));
  addIfMissing(
    new TextField({
      name: "secretCode",
      required: true,
      min: 4,
      max: 4,
      pattern: "^\\d{4}$",
    }),
  );
  addIfMissing(new TextField({ name: "location", required: true, max: 180 }));
  addIfMissing(new TextField({ name: "mapLocation", required: false, max: 500 }));
  addIfMissing(
    new TextField({
      name: "date",
      required: true,
      max: 10,
      pattern: "^\\d{4}-\\d{2}-\\d{2}$",
    }),
  );
  addIfMissing(
    new TextField({
      name: "time",
      required: true,
      max: 5,
      pattern: "^\\d{2}:\\d{2}$",
    }),
  );
  addIfMissing(new TextField({ name: "note", required: false, max: 2000 }));
  addIfMissing(
    new SelectField({
      name: "status",
      required: true,
      maxSelect: 1,
      values: ["active", "done", "cancelled"],
    }),
  );
  addIfMissing(
    new TextField({ name: "cancelReason", required: false, max: 2000 }),
  );
  addIfMissing(new TextField({ name: "cancelledAt", required: false, max: 40 }));
  addIfMissing(new TextField({ name: "createdAt", required: true, max: 40 }));

  return app.save(collection);
}, (app) => {
  // The migration intentionally does not remove fields on rollback: removing
  // them would discard queue data that was stored after this repair.
});
