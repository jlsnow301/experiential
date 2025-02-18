const ulClassNames = "list-disc list-inside p-2";
const liClassNames = "text-sm m-2";

type StringContentProps = {
  content: string;
};

export function StringContent(props: StringContentProps) {
  const { content } = props;

  return <p>{content}</p>;
}

type ListContentProps = {
  content: string[];
};

export function ListContent(props: ListContentProps) {
  const { content } = props;

  return (
    <ul className={ulClassNames}>
      {content.map((contentItem, index) => (
        <li className={liClassNames} key={index}>
          {contentItem}
        </li>
      ))}
    </ul>
  );
}

function getContentHeaderFromContentKey(contentKey: string) {
  return contentKey.charAt(0).toUpperCase() + contentKey.slice(1);
}

type ObjectContentProps = {
  content: Record<string, string[]>;
};

export function ObjectContent(props: ObjectContentProps) {
  const { content } = props;
  const contentKeys = Object.keys(content);

  return (
    <div className="overflow-y-auto">
      {contentKeys.map((contentKey, index) => (
        <div className="overflow-y-auto" key={index}>
          <h1 className="font-bold text-lg">
            {getContentHeaderFromContentKey(contentKey)}
          </h1>
          <ul className={ulClassNames}>
            {content[contentKey].map((contentValue, index) => (
              <li className={liClassNames} key={index}>
                {contentValue}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
